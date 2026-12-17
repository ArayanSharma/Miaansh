import { Testimonial } from "../../src/modules/testimonials/testimonial.model.js";
import assert from "node:assert/strict";
import { test } from "node:test";
import { randomUUID } from "node:crypto";
import { Enquiry } from "../../src/modules/enquiries/enquiry.model.js";
import { createEnquiry } from "../../src/modules/enquiries/enquiry.service.js";
import { createEnquirySchema } from "../../src/modules/enquiries/enquiry.validator.js";
import { sitemapEntries, sitemapXml } from "../../src/common/utils/sitemap.js";

test("testimonials may omit the optional rating but reject fractional stars", async () => {
  const record = new Testimonial({
    name: "Test visitor", message: "Review fixture", createdBy: "1234567890abcdef12345678",
  });
  await record.validate();
  record.rating = 3.5;
  await assert.rejects(record.validate(), /Rating/);
});

const fields = {
  name: "Example Visitor",
  phone: "+919999999999",
  email: "visitor@example.test",
  consentAccepted: true,
  source: "contact",
  service: "1234567890abcdef12345678",
  message: "Please contact me",
};

test("the contact form can omit passengers in both validation layers", async () => {
  const data = createEnquirySchema.parse(fields);
  const record = new Enquiry({ ...data, referenceNumber: "fixture", consentAcceptedAt: new Date() });
  await record.validate();
  assert.equal(record.passengers, null);
  record.passengers = 2.5;
  await assert.rejects(record.validate(), /passengers/);
});

test("contact requires a service, message and consent and rejects honeypot submissions", () => {
  for (const invalid of [{ service: null }, { message: " " }, { consentAccepted: false }, { website: "bot" }]) {
    assert.equal(createEnquirySchema.safeParse({ ...fields, ...invalid }).success, false);
  }
});

test("identical enquiry retries return the original receipt after a unique index collision", async t => {
  const request = createEnquirySchema.parse({
    ...fields, source: "home", service: null, submissionId: randomUUID(),
  });
  let record;
  t.mock.method(Enquiry, "create", async data => {
    if (!record) return record = { ...data, createdAt: new Date() };
    assert.equal(data.submissionKey, record.submissionKey);
    throw Object.assign(new Error("Duplicate"), { code: 11000, keyPattern: { submissionKey: 1 } });
  });
  t.mock.method(Enquiry, "findOne", ({ submissionKey }) => {
    assert.equal(submissionKey, record.submissionKey);
    return { select: () => ({ lean: async () => record }) };
  });
  const receipt = await createEnquiry(request);
  assert.deepEqual(await createEnquiry(request), receipt);
  assert.ok(record.submissionKey);
  assert.ok(!Object.hasOwn(record, "submissionId"));
});

test("sitemap uses the configured site origin and encodes resource slugs", () => {
  const entries = [
    ...sitemapEntries([{ slug: "" }]),
    ...sitemapEntries([{ slug: "private-charters", updatedAt: new Date(0) }], "/services/"),
    ...sitemapEntries([{ slug: "article & travel" }], "/blogs/"),
  ];
  const xml = sitemapXml(entries, "https://example.test");
  assert.ok(xml.includes("<loc>https://example.test/</loc>"));
  assert.ok(xml.includes("/services/private-charters</loc><lastmod>1970-01-01"));
  assert.ok(xml.includes("/blogs/article%20%26%20travel</loc>"));
  assert.equal(xml.match(/<url>/g).length, 3);
});
