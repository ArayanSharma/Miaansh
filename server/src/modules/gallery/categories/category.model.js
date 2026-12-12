import mongoose from "mongoose";

import { GALLERY_STATUS, GALLERY_LIMITS, ALLOWED_GALLERY_ICONS } from "../gallery.constants.js";

const galleryCategorySchema = new mongoose.Schema(
  {
    categoryKey: { type: String, trim: true, immutable: true },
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
    icon: { type: String, enum: ALLOWED_GALLERY_ICONS, default: null },
    coverImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    status: {
      type: String,
      enum: Object.values(GALLERY_STATUS),
      default: GALLERY_STATUS.ACTIVE,
    },
    order: {
      type: Number,
      min: 0,
      max: GALLERY_LIMITS.MAX_ORDER,
      default: 0,
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true, versionKey: false }
);

galleryCategorySchema.index({ categoryKey: 1 }, { unique: true, sparse: true });
galleryCategorySchema.index({ status: 1, order: 1 });
galleryCategorySchema.index({ coverImage: 1 });

export const GalleryCategory = mongoose.models.GalleryCategory
  || mongoose.model("GalleryCategory", galleryCategorySchema);
