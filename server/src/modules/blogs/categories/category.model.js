import mongoose from "mongoose";

import { BLOG_CATEGORY_STATUS, BLOG_LIMITS } from "../blog.constants.js";

const blogCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 120,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
    coverImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    status: {
      type: String,
      enum: Object.values(BLOG_CATEGORY_STATUS),
      default: BLOG_CATEGORY_STATUS.ACTIVE,
    },
    order: {
      type: Number,
      min: 0,
      max: BLOG_LIMITS.MAX_ORDER,
      default: 0,
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true, versionKey: false }
);

blogCategorySchema.index({ status: 1, order: 1 });
blogCategorySchema.index({ coverImage: 1 });

export const BlogCategory = mongoose.models.BlogCategory
  || mongoose.model("BlogCategory", blogCategorySchema);
