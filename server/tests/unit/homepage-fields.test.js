import assert from "node:assert/strict";
import test from "node:test";

import { createBannerSchema, updateBannerSchema } from "../../src/modules/banners/banner.validator.js";
import { createTestimonialSchema, updateTestimonialSchema } from "../../src/modules/testimonials/testimonial.validator.js";
import { createCategorySchema, updateCategorySchema } from "../../src/modules/gallery/categories/category.validator.js";
import { DEFAULT_SECTIONS } from "../../src/modules/sections/section.defaults.js";
import { extractMediaRefs, resolveContentMedia, validateSectionContent } from "../../src/modules/sections/section.utils.js";

const mediaId = "a".repeat(24);

test("banner and testimonial create and patch schemas accept optional media references", () => {
  const banner = { name: "Banner", placement: "home-hero", desktopImage: mediaId };
  assert.equal(createBannerSchema.parse(banner).foregroundImage, null);
  assert.equal(createBannerSchema.parse({ ...banner, foregroundImage: mediaId }).foregroundImage, mediaId);
  assert.equal(updateBannerSchema.parse({ foregroundImage: null }).foregroundImage, null);
  assert.equal(updateBannerSchema.safeParse({ foregroundImage: "invalid" }).success, false);

  const testimonial = { name: "Test customer", message: "Test review" };
  assert.equal(createTestimonialSchema.parse(testimonial).coverImage, null);
  assert.equal(createTestimonialSchema.parse({ ...testimonial, coverImage: mediaId }).coverImage, mediaId);
  assert.equal(updateTestimonialSchema.parse({ coverImage: null }).coverImage, null);
  assert.equal(updateTestimonialSchema.safeParse({ coverImage: "invalid" }).success, false);
});

test("strengths and FAQ image IDs are extracted and resolved like existing section images", () => {
  const media = { _id: mediaId, url: "https://example.test/image.png" };
  for (const type of ["features", "faq"]) {
    const content = validateSectionContent(type, { image: mediaId });
    assert.deepEqual(extractMediaRefs(content), [mediaId]);
    assert.deepEqual(resolveContentMedia(content, new Map([[mediaId, media]])).image, media);
    assert.equal(validateSectionContent(type, {}).image, null);
    assert.throws(() => validateSectionContent(type, { image: "invalid" }), /Section content validation failed/);
  }
  assert.equal(validateSectionContent("faq", { featuredOnly: true }).featuredOnly, true);
});

test("legacy About highlights and new icon-bearing highlights can coexist", () => {
  const highlights = ["Legacy highlight", { title: "New highlight", icon: "ShieldCheck" }];
  assert.deepEqual(validateSectionContent("about", { highlights }).highlights, highlights);
  assert.throws(() => validateSectionContent("about", { highlights: [{ title: "Invalid", icon: "Unknown" }] }), /Section content validation failed/);
});

test("gallery category icons are optional and restricted to the allowlist", () => {
  assert.equal(createCategorySchema.parse({ name: "Category" }).icon, null);
  assert.equal(updateCategorySchema.parse({ icon: "Plane" }).icon, "Plane");
  assert.equal(updateCategorySchema.safeParse({ icon: "Unknown" }).success, false);
});

test("new homepage seeds follow the reference order and satisfy their section schemas", () => {
  const sections = DEFAULT_SECTIONS.home;
  assert.deepEqual(sections.map(({ sectionKey }) => sectionKey), [
    "hero", "about", "services", "strengths", "founder", "blogs", "gallery", "testimonials", "enquiry", "faq",
  ]);
  for (const { type, content } of sections) validateSectionContent(type, content);
});
