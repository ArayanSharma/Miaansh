import mongoose from "mongoose";

import { GALLERY_STATUS, GALLERY_LIMITS } from "./gallery.constants.js";

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    image: { type: mongoose.Schema.Types.ObjectId, ref: "Media", required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "GalleryCategory", required: true },
    altText: { type: String, trim: true, maxlength: 300, default: "" },
    location: { type: String, trim: true, maxlength: 200, default: "" },
    eventDate: { type: Date, default: null },
    status: {
      type: String,
      enum: Object.values(GALLERY_STATUS),
      default: GALLERY_STATUS.INACTIVE,
    },
    isFeatured: { type: Boolean, default: false },
    order: {
      type: Number,
      min: 0,
      max: GALLERY_LIMITS.MAX_ORDER,
      default: 0,
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true, versionKey: false }
);

gallerySchema.index({ status: 1, order: 1 });
gallerySchema.index({ category: 1, status: 1, order: 1 });
gallerySchema.index({ status: 1, isFeatured: 1, order: 1 });
gallerySchema.index({ image: 1 });
gallerySchema.index({ category: 1, image: 1 }, { unique: true });
gallerySchema.index({ createdAt: -1 });

export const Gallery = mongoose.models.Gallery || mongoose.model("Gallery", gallerySchema);
