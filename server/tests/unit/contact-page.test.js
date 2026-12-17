import assert from "node:assert/strict";
import test from "node:test";
import { CONTACT_BANNER } from "../../src/modules/pages/page.constants.js";
import { updatePageSchema } from "../../src/modules/pages/page.validator.js";
import { DEFAULT_SECTIONS } from "../../src/modules/sections/section.defaults.js";
import { validateSectionContent, extractMediaRefs } from "../../src/modules/sections/section.utils.js";
import { legalSettingsSchema, officeSettingsSchema } from "../../src/modules/settings/settings.validator.js";
import { createEnquirySchema } from "../../src/modules/enquiries/enquiry.validator.js";
import { createEnquiry } from "../../src/modules/enquiries/enquiry.service.js";
import { Enquiry } from "../../src/modules/enquiries/enquiry.model.js";
import { Service } from "../../src/modules/services/service.model.js";

const input = {
  name: " Zo? ? ", phone: "+442071234567", email: " CONTACT@example.org ",
  consentAccepted: true, source: "contact", service: "a".repeat(24), message: " Test message ",
};

test("contact enquiries require a service and message without changing homepage rules", () => {
  const { service, message, ...base } = input;
  const parsed = createEnquirySchema.parse(input);
  assert.equal(parsed.name, "Zo? ?");
  assert.equal(parsed.email, "contact@example.org");
  assert.equal(parsed.message, "Test message");
  assert.equal(parsed.company, "");
  for (const change of [{ service: null }, { service: "unknown" }, { message: " " }, { name: "  " },
    { phone: "invalid" }, { consentAccepted: false }, { website: "bot" }, { company: "a".repeat(151) }]) {
    assert.equal(createEnquirySchema.safeParse({ ...input, ...change }).success, false);
  }
  assert.equal(createEnquirySchema.safeParse({ ...base, message }).success, false);
  assert.equal(createEnquirySchema.safeParse({ ...base, service }).success, false);
  assert.equal(createEnquirySchema.safeParse({ ...base, source: "home" }).success, true);
});

test("contact submissions require a published service and create one enquiry with a reference", async (t) => {
  let published = false;
  const lookup = t.mock.method(Service, "findOne", () => ({
    select: () => ({ lean: async () => published ? { title: "Test service" } : null }),
  }));
  const save = t.mock.method(Enquiry, "create", async (record) => record);
  const payload = createEnquirySchema.parse(input);
  await assert.rejects(createEnquiry(payload), /unavailable/);
  assert.equal(save.mock.callCount(), 0);
  assert.deepEqual(lookup.mock.calls[0].arguments[0], { _id: input.service, status: "published" });
  published = true;
  const result = await createEnquiry(payload);
  assert.equal(save.mock.callCount(), 1);
  const [record] = save.mock.calls[0].arguments;
  assert.equal(record.source, "contact");
  assert.equal(record.serviceTitle, "Test service");
  assert.ok(record.consentAcceptedAt instanceof Date);
  assert.ok(result.referenceNumber);
  assert.equal(result.referenceNumber, record.referenceNumber);
  assert.ok(!("website" in record));
});

test("contact defaults validate and keep section images in existing media references", () => {
  const { banner } = updatePageSchema.parse({ banner: CONTACT_BANNER });
  assert.equal(banner.buttons.length, 2);
  assert.ok(banner.buttons.every(({ href }) => href === "/contact-us#contact-enquiry"));
  const sections = DEFAULT_SECTIONS.contact;
  assert.deepEqual(sections.map(({ sectionKey }) => sectionKey), ["introduction", "enquiry", "office-location", "social-connect", "cta"]);
  const validated = sections.map(({ type, content }) => validateSectionContent(type, content));
  assert.ok(validated[1].panelHeading);
  assert.deepEqual(extractMediaRefs({ ...validated[1], image: input.service }), [input.service]);
});

test("office embed and legal URLs can be cleared and reject unsupported destinations", () => {
  for (const mapEmbedUrl of ["", "https://www.google.com/maps/embed?pb=test"]) {
    assert.ok(officeSettingsSchema.safeParse({ mapEmbedUrl }).success);
  }
  for (const mapEmbedUrl of ["https://www.google.com.example.org/maps/embed?pb=x", "https://www.google.com/search", "javascript:alert(1)"]) {
    assert.equal(officeSettingsSchema.safeParse({ mapEmbedUrl }).success, false);
  }
  assert.ok(legalSettingsSchema.safeParse({ privacyPolicyUrl: "" }).success);
  assert.ok(legalSettingsSchema.safeParse({ privacyPolicyUrl: "https://example.org/privacy" }).success);
  assert.equal(legalSettingsSchema.safeParse({ privacyPolicyUrl: "javascript:alert(1)" }).success, false);
});
