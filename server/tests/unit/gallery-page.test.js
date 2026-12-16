import assert from "node:assert/strict";
import test from "node:test";
import { Page } from "../../src/modules/pages/page.model.js";
import { updatePageSchema } from "../../src/modules/pages/page.validator.js";
import { DEFAULT_SECTIONS } from "../../src/modules/sections/section.defaults.js";
import { validateSectionContent } from "../../src/modules/sections/section.utils.js";
import { Gallery } from "../../src/modules/gallery/gallery.model.js";
import { getPublicGallery } from "../../src/modules/gallery/gallery.service.js";
import { publicGalleryQuerySchema } from "../../src/modules/gallery/gallery.validator.js";

test("gallery banner accepts independent media references and a removable caption", async () => {
  const banner = {
    image: "a".repeat(24),
    mobileImage: "b".repeat(24),
    secondaryImage: "c".repeat(24),
    caption: "01 / AVIATION EXPERIENCES",
    buttons: [{ label: "Explore Our Gallery", href: "/gallery#gallery-grid" }],
  };
  const payload = updatePageSchema.parse({ banner });
  const page = new Page({ pageKey: "gallery", title: "Gallery", slug: "gallery", ...payload });
  await page.validate();
  for (const key of ["image", "mobileImage", "secondaryImage"]) {
    assert.equal(String(page.banner[key]), banner[key]);
  }
  assert.equal(page.banner.caption, banner.caption);
  const clear = { banner: { secondaryImage: null, caption: "" } };
  assert.deepEqual(updatePageSchema.parse(clear), clear);
  assert.equal(updatePageSchema.safeParse({ banner: { secondaryImage: "bad-id" } }).success, false);
  assert.equal(updatePageSchema.safeParse({ banner: { caption: "a".repeat(101) } }).success, false);
});

test("gallery sections validate and provide filters and both CTA destinations", () => {
  const sections = DEFAULT_SECTIONS.gallery;
  assert.deepEqual(sections.map(({ sectionKey }) => sectionKey), ["gallery-list", "cta"]);
  const [listing, cta] = sections.map(({ type, content }) => validateSectionContent(type, content));
  assert.equal(listing.showFilters, true);
  assert.equal(listing.limit, 8);
  assert.deepEqual(cta.buttons.map(({ href }) => href), ["/request-charter", "/contact-us"]);
});

test("public gallery filters active records and media before counting and paging", async (t) => {
  const query = publicGalleryQuerySchema.parse({ category: "joy-rides", page: "2", limit: "8" });
  const aggregate = t.mock.method(Gallery, "aggregate", async () => [{ items: [], metadata: [{ total: 16 }] }]);
  const result = await getPublicGallery(query);
  const [pipeline] = aggregate.mock.calls[0].arguments;
  const matches = pipeline.slice(0, -1).filter((stage) => stage.$match).map((stage) => stage.$match);
  assert.ok(matches.some((filter) => filter.status === "active"));
  assert.ok(matches.some((filter) => filter["category.status"] === "active" && filter["category.slug"] === "joy-rides"));
  assert.ok(matches.some((filter) => filter["image.resourceType"] === "image" && filter["image.url"].$ne === ""));
  const { items } = pipeline.at(-1).$facet;
  assert.deepEqual(items.slice(0, 3), [{ $sort: { order: 1, _id: 1 } }, { $skip: 8 }, { $limit: 8 }]);
  assert.equal(result.pagination.hasNextPage, false);
});
