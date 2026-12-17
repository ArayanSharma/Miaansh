import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { Blog } from "../../src/modules/blogs/blog.model.js";
import { BlogCategory } from "../../src/modules/blogs/categories/category.model.js";
import { getPublicBlogs, getRecommendedBlogs } from "../../src/modules/blogs/blog.service.js";
import { publicBlogQuerySchema } from "../../src/modules/blogs/blog.validator.js";
import { DEFAULT_SECTIONS } from "../../src/modules/sections/section.defaults.js";
import { validateSectionContent } from "../../src/modules/sections/section.utils.js";

test("blogs sections preserve legacy content and validate ordered unique selections", () => {
  const sections = DEFAULT_SECTIONS.blogs;
  assert.deepEqual(sections.map((section) => section.sectionKey), ["featured-blogs", "blogs-list", "recommended-blogs", "newsletter", "cta"]);
  const [featured, listing, recommendations] = sections.map(({ type, content }) => validateSectionContent(type, content));
  assert.equal(featured.featuredOnly, true);
  assert.equal(listing.limit, 6);
  assert.ok(listing.searchHeading);
  assert.deepEqual(recommendations.articleIds, []);
  assert.equal(validateSectionContent("blogs", { heading: "Legacy" }).heading, "Legacy");
  const ids = Array.from({ length: 5 }, () => String(new mongoose.Types.ObjectId()));
  for (const articleIds of [ids, [ids[0], ids[0]], ["bad-id"]]) {
    assert.throws(() => validateSectionContent("blogs", { articleIds }));
  }
});

function mockListing(t, items) {
  const find = t.mock.method(BlogCategory, "find", () => ({
    select: () => ({ lean: async () => [{ _id: "active-category" }] }),
  }));
  const aggregate = t.mock.method(Blog, "aggregate", async () => [{ items, metadata: [{ total: items.length }] }]);
  t.mock.method(Blog, "populate", async (records) => records);
  return { find, aggregate };
}

test("public blog search escapes patterns and combines category, featured and pagination filters", async (t) => {
  const { find, aggregate } = mockListing(t, []);
  const query = publicBlogQuerySchema.parse({
    search: "  jet.*  ", category: "private-aviation", isFeatured: "true", page: "2", limit: "6", sort: "order",
  });
  const { pagination } = await getPublicBlogs(query);
  assert.equal(pagination.total, 0);
  assert.deepEqual(find.mock.calls[0].arguments[0], { status: "active", slug: "private-aviation" });
  const [pipeline] = aggregate.mock.calls[0].arguments;
  const filter = pipeline[0].$match;
  assert.equal(filter.status, "published");
  assert.equal(filter.isFeatured, true);
  assert.deepEqual(filter.category.$in, ["active-category"]);
  for (const field of ["title", "excerpt", "tags"]) {
    const regex = filter.$or.find((item) => item[field])[field];
    assert.ok(regex.test("Jet.*"));
    assert.ok(!regex.test("Jet ride"));
  }
  const projection = pipeline.find((stage) => stage.$project).$project;
  for (const field of ["content", "contentImages", "createdBy", "updatedBy"]) assert.ok(!(field in projection));
  assert.ok(pipeline.some((stage) => stage.$unwind === "$featuredImage"));
  assert.deepEqual(pipeline.at(-1).$facet.items, [{ $skip: 6 }, { $limit: 6 }]);
  for (const search of ["x".repeat(101), { $ne: null }]) {
    assert.equal(publicBlogQuerySchema.safeParse({ search }).success, false);
  }
});

test("recommendations preserve editor order and skip unavailable records", async (t) => {
  const ids = Array.from({ length: 3 }, () => String(new mongoose.Types.ObjectId()));
  const { aggregate } = mockListing(t, [{ _id: ids[2] }, { _id: ids[0] }]);
  assert.deepEqual(await getRecommendedBlogs([]), []);
  assert.equal(aggregate.mock.callCount(), 0);
  const articles = await getRecommendedBlogs(ids);
  assert.deepEqual(articles.map((article) => article._id), [ids[0], ids[2]]);
  const [pipeline] = aggregate.mock.calls[0].arguments;
  assert.deepEqual(pipeline[0].$match._id.$in.map(String), ids);
  assert.equal(pipeline[0].$match.status, "published");
});
