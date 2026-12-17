import test from "node:test";
import assert from "node:assert/strict";
import { updateServiceSchema } from "../src/modules/services/service.validator.js";
import { extractServiceMediaRefs, mergeServiceData } from "../src/modules/services/service.utils.js";

test("existing service updates work and nested changes preserve content", () => {
  const current = { overview: { heading: "Title" }, process: { items: [{ title: "Start" }] } };
  const patch = updateServiceSchema.parse({ overview: { description: "Description" } });
  const result = mergeServiceData(current, patch);
  assert.equal(result.overview.heading, "Title");
  assert.deepEqual(result.process, current.process);
});

test("service items reject unsafe destinations, unknown icons and excessive counts", () => {
  const valid = items => updateServiceSchema.safeParse({ options: { items } }).success;
  const item = { title: "Option", href: "/request-charter" };
  assert.ok(valid([item]));
  assert.ok(!valid([{ ...item, href: "javascript:alert(1)" }]));
  assert.ok(!valid([{ ...item, icon: "Arbitrary" }]));
  assert.ok(!valid(Array(21).fill(item)));
});

test("new service media is tracked once even when reused or hidden", () => {
  const image = "ab".repeat(12);
  const mobileImage = "cd".repeat(12);
  const group = { items: [{ title: "Item", image, isVisible: false }] };
  const data = updateServiceSchema.parse({
    options: group, highlights: group, process: group, cta: { mobileImage },
  });
  assert.deepEqual(extractServiceMediaRefs(data), [image, mobileImage]);
});
