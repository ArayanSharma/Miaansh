import assert from "node:assert/strict";
import test from "node:test";
import { Page } from "../../src/modules/pages/page.model.js";
import { updatePageSchema } from "../../src/modules/pages/page.validator.js";
import { DEFAULT_SECTIONS } from "../../src/modules/sections/section.defaults.js";
import { validateSectionContent, extractMediaRefs } from "../../src/modules/sections/section.utils.js";

const mediaId = "d".repeat(24);

test("banner updates accept mobile media and validated buttons without requiring either field", async () => {
  assert.deepEqual(updatePageSchema.parse({ banner: { heading: "Old banner" } }), { banner: { heading: "Old banner" } });
  const banner = { mobileImage: mediaId, buttons: [{ label: "Explore", href: "/services" }] };
  const payload = updatePageSchema.parse({ banner });
  const page = new Page({ pageKey: "about", title: "About", slug: "about-us", banner: payload.banner });
  await page.validate();
  assert.equal(String(page.banner.mobileImage), mediaId);
  assert.equal(page.banner.buttons[0].variant, "primary");
  assert.equal(updatePageSchema.safeParse({ banner: { ...banner, mobileImage: "invalid" } }).success, false);
  assert.equal(updatePageSchema.safeParse({ banner: { buttons: [{ label: "Explore", href: "//example.test" }] } }).success, false);
});

test("About seeds use five valid records and omit unapproved founder details", () => {
  const sections = DEFAULT_SECTIONS.about;
  assert.deepEqual(sections.map(({ sectionKey }) => sectionKey), ["introduction", "vision-mission", "founder", "strengths", "cta"]);
  const validated = sections.map(({ type, content }) => validateSectionContent(type, content));
  assert.equal(validated[0].highlights[1].icon, "UserRound");
  assert.ok(validated[0].highlights[1].description);
  assert.equal(validated[2].quote, "");
  assert.equal(validated[2].name, "");
  assert.equal(validated[2].image, null);
  assert.equal(validated[3].items.length, 6);
});

test("vision and mission images remain independent and are included in media references", () => {
  const secondId = "e".repeat(24);
  const content = validateSectionContent("vision-mission", {
    vision: { title: "Vision", image: mediaId },
    mission: { title: "Mission", image: secondId },
  });
  assert.deepEqual(extractMediaRefs(content), [mediaId, secondId]);
});
