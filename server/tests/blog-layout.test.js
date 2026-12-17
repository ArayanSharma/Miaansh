import test from "node:test";
import assert from "node:assert/strict";
import { extractContentMediaIds, sanitizeBlogContent } from "../src/modules/blogs/blog.utils.js";

test("blog lists preserve supported layouts and media references only", () => {
  const id = "1234567890abcdef12345678";
  for (const [tag, layout] of [["ul", "featureGrid"], ["ul", "imageCards"], ["ol", "timeline"]]) {
    const clean = sanitizeBlogContent(`<${tag} data-layout="${layout}"><li><p>Title<br>Description</p><img data-media-id="${id}" src="https://example.org" onload="alert(1)"></li></${tag}>`);
    assert.ok(clean.includes(`data-layout="${layout}"`));
    assert.deepEqual(extractContentMediaIds(clean), [id]);
    assert.doesNotMatch(clean, /src=|onload/);
  }
  assert.equal(sanitizeBlogContent('<ul data-layout="timeline"><li>Text</li></ul><ol data-layout="unknown"></ol>'), "<ul><li>Text</li></ul><ol></ol>");
});
