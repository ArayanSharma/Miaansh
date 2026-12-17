import assert from "node:assert/strict";
import { test } from "node:test";
import { escapeCsvValue, escapeRegex } from "../../src/common/utils/textEscaping.js";

test("search punctuation is matched literally across CMS filters", () => {
  const value = "C++ (A/B) [1].*? ^$ | \\";
  const pattern = new RegExp(escapeRegex(value));
  assert.ok(pattern.test(value));
  assert.equal(pattern.test(value.replace(".*", "abc")), false);
});

test("CSV cells preserve quotes and neutralize formula prefixes", () => {
  assert.equal(escapeCsvValue('Hello, "team"'), '"Hello, ""team"""');
  assert.equal(escapeCsvValue(null), '""');
  for (const input of ["=1", " +2", "-3", "@name", "\ttext", "\ntext"]) {
    assert.equal(escapeCsvValue(input), `"'${input}"`);
  }
});
