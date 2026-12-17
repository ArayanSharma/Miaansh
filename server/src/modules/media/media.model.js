import mongoose from "mongoose";
import { MEDIA_TYPES, MEDIA_FOLDERS } from "./media.constants.js";

const mediaSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, maxlength: 200, default: "" },
    altText: { type: String, trim: true, maxlength: 300, default: "" },
    originalName: { type: String, required: true, trim: true },
    archivedAt: { type: Date, default: null },
    publicId: { type: String, required: true, unique: true },
    url: { type: String, required: true },
    resourceType: {
      type: String,
      enum: Object.values(MEDIA_TYPES),
      default: MEDIA_TYPES.IMAGE,
    },
    mimeType: { type: String, required: true },
    format: { type: String, required: true },
    size: { type: Number, required: true, min: 1 },
    width: { type: Number, min: 1 },
    height: { type: Number, min: 1 },
    folder: {
      type: String,
      enum: Object.values(MEDIA_FOLDERS),
      default: MEDIA_FOLDERS.GENERAL,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
  },
  { timestamps: true, versionKey: false }
);

mediaSchema.index({ folder: 1, createdAt: -1 });
mediaSchema.index({ createdAt: -1 });
mediaSchema.index({ title: "text", originalName: "text", altText: "text" });

export const Media = mongoose.models.Media || mongoose.model("Media", mediaSchema);
