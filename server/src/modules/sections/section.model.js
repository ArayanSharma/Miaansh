import mongoose from "mongoose";
import { SECTION_TYPES, MAX_SECTION_ORDER } from "./section.constants.js";

const sectionSchema = new mongoose.Schema({
  page: { type: mongoose.Schema.Types.ObjectId, ref: "Page", required: true, immutable: true },
  sectionKey: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 100,
    immutable: true,
    match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  },
  name: { type: String, required: true, trim: true, maxlength: 150 },
  type: { type: String, enum: Object.values(SECTION_TYPES), required: true, immutable: true },
  content: { type: mongoose.Schema.Types.Mixed, required: true, default: () => ({}) },
  mediaRefs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Media" }],
  order: { type: Number, min: 0, max: MAX_SECTION_ORDER, default: 0 },
  isVisible: { type: Boolean, default: false },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
}, { timestamps: true, versionKey: false, minimize: false });

sectionSchema.index({ page: 1, sectionKey: 1 }, { unique: true });
sectionSchema.index({ page: 1, isVisible: 1, order: 1 });
sectionSchema.index({ mediaRefs: 1 });

export const Section = mongoose.models.Section || mongoose.model("Section", sectionSchema);
