import mongoose from "mongoose";
import { PAGE_STATUS, PAGE_KEYS } from "./page.constants.js";
import { BUTTON_VARIANTS, LINK_TARGETS } from "../sections/section.constants.js";

const bannerSchema = new mongoose.Schema({
  heading: { type: String, trim: true, maxlength: 200, default: "" },
  subheading: { type: String, trim: true, maxlength: 500, default: "" },
  image: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
  secondaryImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
  eyebrow: { type: String, trim: true, maxlength: 80 },
  helpEyebrow: { type: String, trim: true, maxlength: 80 },
  caption: { type: String, trim: true, maxlength: 100, default: "" },
  mobileImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
  buttons: {
    type: [new mongoose.Schema({
      label: { type: String, required: true, maxlength: 80 },
      href: { type: String, required: true, maxlength: 500 },
      variant: { type: String, enum: Object.values(BUTTON_VARIANTS), default: BUTTON_VARIANTS.PRIMARY },
      target: { type: String, enum: Object.values(LINK_TARGETS), default: LINK_TARGETS.SELF },
    }, { _id: false })],
    default: [],
  },
  isVisible: { type: Boolean, default: true },
}, { _id: false });

const seoSchema = new mongoose.Schema({
  metaTitle: { type: String, trim: true, maxlength: 70, default: "" },
  metaDescription: { type: String, trim: true, maxlength: 170, default: "" },
  keywords: { type: [String], default: [] },
  ogImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
  noIndex: { type: Boolean, default: false },
}, { _id: false });

const pageSchema = new mongoose.Schema({
  pageKey: {
    type: String,
    enum: Object.values(PAGE_KEYS),
    required: true,
    unique: true,
    immutable: true,
  },
  title: { type: String, required: true, trim: true, maxlength: 150 },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 150,
    match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  },
  description: { type: String, trim: true, maxlength: 2000, default: "" },
  banner: { type: bannerSchema, default: () => ({}) },
  seo: { type: seoSchema, default: () => ({}) },
  status: { type: String, enum: Object.values(PAGE_STATUS), default: PAGE_STATUS.DRAFT },
  order: { type: Number, min: 0, default: 0 },
  showInNavigation: { type: Boolean, default: true },
  publishedAt: { type: Date, default: null },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
}, { timestamps: true, versionKey: false });

pageSchema.index({ status: 1, order: 1 });

export const Page = mongoose.models.Page || mongoose.model("Page", pageSchema);
