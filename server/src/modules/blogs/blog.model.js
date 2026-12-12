import mongoose from "mongoose";

import { BLOG_STATUS, BLOG_LIMITS } from "./blog.constants.js";

const authorSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 150, default: "Miaansh Aviation" },
    designation: { type: String, trim: true, maxlength: 150, default: "" },
    avatar: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
  },
  { _id: false }
);

const seoSchema = new mongoose.Schema(
  {
    metaTitle: { type: String, trim: true, maxlength: 70, default: "" },
    metaDescription: { type: String, trim: true, maxlength: 170, default: "" },
    keywords: { type: [String], default: [] },
    ogImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    noIndex: { type: Boolean, default: false },
  },
  { _id: false }
);

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: BLOG_LIMITS.MAX_TITLE },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: BLOG_LIMITS.MAX_SLUG,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    excerpt: { type: String, trim: true, maxlength: BLOG_LIMITS.MAX_EXCERPT, default: "" },
    content: { type: String, maxlength: BLOG_LIMITS.MAX_CONTENT, default: "" },
    featuredImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    thumbnail: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    contentImages: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Media" }],
      default: [],
    },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "BlogCategory", required: true },
    author: { type: authorSchema, default: () => ({}) },
    tags: { type: [String], default: [] },
    readingTime: { type: Number, min: 0, default: 0 },
    status: {
      type: String,
      enum: Object.values(BLOG_STATUS),
      default: BLOG_STATUS.DRAFT,
    },
    isFeatured: { type: Boolean, default: false },
    order: {
      type: Number,
      min: 0,
      max: BLOG_LIMITS.MAX_ORDER,
      default: 0,
    },
    seo: { type: seoSchema, default: () => ({}) },
    publishedAt: { type: Date, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true, versionKey: false }
);

blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ category: 1, status: 1, publishedAt: -1 });
blogSchema.index({ status: 1, isFeatured: 1, order: 1 });
blogSchema.index({ tags: 1, status: 1 });
blogSchema.index({ featuredImage: 1 });
blogSchema.index({ thumbnail: 1 });
blogSchema.index({ contentImages: 1 });
blogSchema.index({ "author.avatar": 1 });
blogSchema.index({ "seo.ogImage": 1 });

export const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
