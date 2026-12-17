import { escapeRegex } from "../../common/utils/textEscaping.js";
import mongoose from "mongoose";
import { Media } from "../media/media.model.js";
import { Blog } from "./blog.model.js";
import { BlogCategory } from "./categories/category.model.js";
import { BLOG_STATUS, BLOG_CATEGORY_STATUS } from "./blog.constants.js";
import {
  resolveBlogSlug,
  sanitizeBlogContent,
  getPlainText,
  calculateReadingTime,
  extractContentMediaIds,
  collectBlogMediaIds,
} from "./blog.utils.js";
import { validateMediaReferences } from "../media/media.reference.js";
import { ApiError } from "../../common/utils/ApiError.js";

const MEDIA_FIELDS = "url altText width height format";
const CATEGORY_FIELDS = "name slug status";

const PUBLIC_DETAIL_FIELDS = `
  title slug excerpt featuredImage thumbnail category author tags
  readingTime isFeatured order publishedAt content contentImages seo updatedAt
`;

const populateBlog = (query, detailed = true) => {
  query
    .populate("featuredImage", MEDIA_FIELDS)
    .populate("thumbnail", MEDIA_FIELDS)
    .populate("category", CATEGORY_FIELDS)
    .populate("author.avatar", MEDIA_FIELDS);

  if (detailed) {
    query
      .populate("contentImages", MEDIA_FIELDS)
      .populate("seo.ogImage", MEDIA_FIELDS);
  }

  return query;
};

const validateCategory = async (categoryId, activeRequired = false) => {
  const category = await BlogCategory.findById(categoryId).lean();

  if (!category) {
    throw new ApiError(400, "Invalid blog category");
  }

  if (
    activeRequired &&
    category.status !== BLOG_CATEGORY_STATUS.ACTIVE
  ) {
    throw new ApiError(400, "Blog category must be active");
  }

  return category;
};

const validateUniqueSlug = async (slug, excludeId = null) => {
  const filter = { slug };

  if (excludeId) {
    filter._id = { $ne: excludeId };
  }

  if (await Blog.exists(filter)) {
    throw new ApiError(409, "Blog slug already exists");
  }
};

const prepareContent = (content) => {
  const sanitizedContent = sanitizeBlogContent(content);

  return {
    content: sanitizedContent,
    contentImages: extractContentMediaIds(sanitizedContent),
    readingTime: calculateReadingTime(sanitizedContent),
  };
};

const validatePublishRequirements = async (blog) => {
  const errors = [];

  if (!blog.title?.trim()) errors.push("Blog title is required");
  if (!blog.slug?.trim()) errors.push("Blog slug is required");
  if (!blog.excerpt?.trim()) errors.push("Blog excerpt is required");
  if (!getPlainText(blog.content)) errors.push("Blog content is required");
  if (!blog.featuredImage) errors.push("Featured image is required");

  if (errors.length) {
    throw new ApiError(400, "Blog is not ready to publish", errors);
  }

  await validateCategory(blog.category, true);
  await validateMediaReferences(collectBlogMediaIds(blog));
};

const buildListFilter = (query) => {
  const filter = {};

  if (query.status) filter.status = query.status;
  if (query.category) filter.category = query.category;
  if (query.tag) filter.tags = query.tag;
  if (query.isFeatured !== undefined) filter.isFeatured = query.isFeatured;

  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search), "i");
    filter.$or = [
      { title: regex },
      { excerpt: regex },
      { slug: regex },
      { tags: regex },
    ];
  }

  return filter;
};

const getSort = (sort, publicOnly = false) => {
  const dateField = publicOnly ? "publishedAt" : "createdAt";

  const options = {
    newest: { [dateField]: -1, _id: -1 },
    oldest: { [dateField]: 1, _id: 1 },
    title: { title: 1, _id: 1 },
    order: { order: 1, _id: 1 },
  };

  return options[sort] || options.newest;
};

const paginateBlogs = async (filter, query) => {
  const { page, limit, sort } = query;
  const fields = "-content -contentImages";

  const [items, total] = await Promise.all([
    populateBlog(Blog.find(filter).select(fields), false)
      .sort(getSort(sort))
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Blog.countDocuments(filter),
  ]);

  return paginatedResult(items, total, page, limit);
};

function paginatedResult(items, total, page, limit) {
  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  };
}

export const createBlog = async (data, adminId) => {
  const slug = resolveBlogSlug(data.title, data.slug);
  await validateUniqueSlug(slug);
  await validateCategory(data.category);

  const prepared = {
    ...data,
    ...prepareContent(data.content),
    slug,
    status: BLOG_STATUS.DRAFT,
    publishedAt: null,
    createdBy: adminId,
    updatedBy: adminId,
  };

  await validateMediaReferences(collectBlogMediaIds(prepared));

  const blog = await Blog.create(prepared);
  return getBlogById(blog._id);
};

export const getAllBlogs = async (query) => {
  return paginateBlogs(buildListFilter(query), query);
};

export const getBlogById = async (id) => {
  const blog = await populateBlog(Blog.findById(id)).lean();

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  return blog;
};

export const updateBlog = async (id, data, adminId) => {
  const existing = await Blog.findById(id).lean();

  if (!existing) {
    throw new ApiError(404, "Blog not found");
  }

  const updates = { ...data };

  if (updates.slug !== undefined) {
    updates.slug = resolveBlogSlug(updates.title ?? existing.title, updates.slug);
    await validateUniqueSlug(updates.slug, id);
  }

  if (updates.content !== undefined) {
    Object.assign(updates, prepareContent(updates.content));
  }

  if (updates.author) {
    updates.author = { ...existing.author, ...updates.author };
  }

  if (updates.seo) {
    updates.seo = { ...existing.seo, ...updates.seo };
  }

  const merged = { ...existing, ...updates };

  await validateCategory(merged.category);
  await validateMediaReferences(collectBlogMediaIds(merged));

  if (existing.status === BLOG_STATUS.PUBLISHED) {
    await validatePublishRequirements(merged);
  }

  const blog = await Blog.findOneAndUpdate(
    { _id: id, updatedAt: existing.updatedAt },
    { $set: { ...updates, updatedBy: adminId } },
    { new: true, runValidators: true }
  );

  if (!blog) {
    throw new ApiError(409, "Blog was modified. Refresh and try again.");
  }

  return getBlogById(blog._id);
};

export const updateBlogStatus = async (id, status, adminId) => {
  const existing = await Blog.findById(id).lean();

  if (!existing) {
    throw new ApiError(404, "Blog not found");
  }

  if (status === BLOG_STATUS.PUBLISHED) {
    await validatePublishRequirements(existing);
  }

  if (existing.status === status) {
    return getBlogById(id);
  }

  const blog = await Blog.findOneAndUpdate(
    { _id: id, updatedAt: existing.updatedAt },
    {
      $set: {
        status,
        publishedAt: status === BLOG_STATUS.PUBLISHED ? new Date() : null,
        updatedBy: adminId,
      },
    },
    { new: true, runValidators: true }
  );

  if (!blog) {
    throw new ApiError(409, "Blog was modified. Refresh and try again.");
  }

  return getBlogById(blog._id);
};

export const updateBlogFeatured = async (id, isFeatured, adminId) => {
  return updateBlog(id, { isFeatured }, adminId);
};

export const deleteBlog = async (id) => {
  const blog = await Blog.findById(id).lean();

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  if (blog.status === BLOG_STATUS.PUBLISHED) {
    throw new ApiError(409, "Unpublish the blog before deleting it");
  }

  const deleted = await Blog.findOneAndDelete({
    _id: id,
    status: BLOG_STATUS.DRAFT,
    updatedAt: blog.updatedAt,
  });

  if (!deleted) {
    throw new ApiError(409, "Blog was modified. Refresh and try again.");
  }
};

const getActiveCategoryIds = async (slug = null) => {
  const filter = { status: BLOG_CATEGORY_STATUS.ACTIVE };

  if (slug && slug !== "all") {
    filter.slug = slug;
  }

  const categories = await BlogCategory.find(filter).select("_id").lean();
  return categories.map((category) => category._id);
};

export const getPublicBlogs = async (query, selectedIds) => {
  const { category, ...otherFilters } = query;
  const categoryIds = await getActiveCategoryIds(category);

  const filter = {
    ...buildListFilter(otherFilters),
    status: BLOG_STATUS.PUBLISHED,
    category: { $in: categoryIds },
  };

  if (selectedIds) filter._id = { $in: selectedIds.map((id) => new mongoose.Types.ObjectId(id)) };
  const { page, limit, sort } = query;
  // Exclude broken media before counting, so each page and its total agree.
  const [result] = await Blog.aggregate([
    { $match: filter },
    { $sort: getSort(sort, true) },
    { $project: {
      title: 1, slug: 1, excerpt: 1, featuredImage: 1, thumbnail: 1,
      category: 1, readingTime: 1, isFeatured: 1, order: 1, publishedAt: 1,
    } },
    { $lookup: {
      from: Media.collection.name, localField: "featuredImage", foreignField: "_id",
      as: "featuredImage", pipeline: [
        { $match: { resourceType: "image", url: { $type: "string", $ne: "" } } },
        { $project: { url: 1, altText: 1, width: 1, height: 1, format: 1 } },
      ],
    } },
    { $unwind: "$featuredImage" },
    { $facet: {
      items: [{ $skip: (page - 1) * limit }, { $limit: limit }],
      metadata: [{ $count: "total" }],
    } },
  ]);
  const items = await Blog.populate(result.items, [
    { path: "thumbnail", select: MEDIA_FIELDS, match: { resourceType: "image", url: { $ne: "" } } },
    { path: "category", select: "name slug" },
  ]);
  return paginatedResult(items, result.metadata[0]?.total ?? 0, page, limit);
};

export const getRecommendedBlogs = async (ids = []) => {
  if (!ids.length) return [];
  const { items } = await getPublicBlogs({ page: 1, limit: ids.length, sort: "order" }, ids);
  const byId = new Map(items.map((item) => [String(item._id), item]));
  return ids.map((id) => byId.get(id)).filter(Boolean);
};

const applySeoFallback = (blog) => {
  const seo = blog.seo || {};

  return {
    ...blog,
    seo: {
      ...seo,
      metaTitle: seo.metaTitle || blog.title.slice(0, 70),
      metaDescription: seo.metaDescription || blog.excerpt.slice(0, 170),
      ogImage: seo.ogImage || blog.featuredImage,
      keywords: seo.keywords?.length ? seo.keywords : blog.tags,
      noIndex: seo.noIndex ?? false,
    },
  };
};

export const getPublicBlogBySlug = async (slug) => {
  const categoryIds = await getActiveCategoryIds();

  const blog = await populateBlog(
    Blog.findOne({
      slug,
      status: BLOG_STATUS.PUBLISHED,
      category: { $in: categoryIds },
    }).select(PUBLIC_DETAIL_FIELDS)
  ).lean();

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  return applySeoFallback(blog);
};

export const getRelatedBlogs = async (slug, limit = 3) => {
  const current = await getPublicBlogBySlug(slug);
  const categoryIds = await getActiveCategoryIds();

  const results = await Blog.aggregate([
    {
      $match: {
        _id: { $ne: current._id },
        status: BLOG_STATUS.PUBLISHED,
        category: { $in: categoryIds },
      },
    },
    {
      $addFields: {
        relevanceScore: {
          $add: [
            {
              $cond: [
                { $eq: ["$category", current.category._id] },
                3,
                0,
              ],
            },
            {
              $size: {
                $setIntersection: [
                  { $ifNull: ["$tags", []] },
                  { $literal: current.tags || [] },
                ],
              },
            },
          ],
        },
      },
    },
    { $sort: { relevanceScore: -1, publishedAt: -1, _id: -1 } },
    { $limit: limit },
    {
      $project: {
        title: 1,
        slug: 1,
        excerpt: 1,
        featuredImage: 1,
        thumbnail: 1,
        category: 1,
        author: 1,
        tags: 1,
        readingTime: 1,
        isFeatured: 1,
        order: 1,
        publishedAt: 1,
      },
    },
  ]);

  return Blog.populate(results, [
    { path: "featuredImage", select: MEDIA_FIELDS },
    { path: "thumbnail", select: MEDIA_FIELDS },
    { path: "category", select: CATEGORY_FIELDS },
    { path: "author.avatar", select: MEDIA_FIELDS },
  ]);
};

export const getIndexableBlogs = async () => Blog.find({
  status: BLOG_STATUS.PUBLISHED,
  category: { $in: await getActiveCategoryIds() },
  "seo.noIndex": { $ne: true },
}).select("slug updatedAt -_id").sort({ slug: 1 }).lean();
