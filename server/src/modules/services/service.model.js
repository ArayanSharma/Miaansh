import mongoose from "mongoose";

import {
  SERVICE_STATUS,
  SERVICE_LIMITS,
} from "./service.constants.js";

import {
  BUTTON_VARIANTS,
  LINK_TARGETS,
  ALLOWED_FEATURE_ICONS,
} from "../sections/section.constants.js";

const { Schema } = mongoose;

const mediaReference = () => ({
  type: Schema.Types.ObjectId,
  ref: "Media",
  default: null,
});

const buttonSchema = new Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    href: {
      type: String,
      required: true,
      maxlength: 500,
    },
    variant: {
      type: String,
      enum: Object.values(BUTTON_VARIANTS),
      default: BUTTON_VARIANTS.PRIMARY,
    },
    target: {
      type: String,
      enum: Object.values(LINK_TARGETS),
      default: LINK_TARGETS.SELF,
    },
  },
  { _id: false }
);

const bannerSchema = new Schema(
  {
    heading: { type: String, trim: true, maxlength: 200, default: "" },
    subheading: { type: String, trim: true, maxlength: 300, default: "" },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    image: mediaReference(),
    mobileImage: mediaReference(),
    buttons: { type: [buttonSchema], default: [] },
    isVisible: { type: Boolean, default: true },
  },
  { _id: false }
);

const overviewSchema = new Schema(
  {
    heading: { type: String, trim: true, maxlength: 200, default: "" },
    description: { type: String, trim: true, maxlength: 10000, default: "" },
    image: mediaReference(),
    label: { type: String, maxlength: 80 },
    secondaryImage: mediaReference(),
    isVisible: { type: Boolean, default: true },
  },
  { _id: false }
);

const featureItemSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
    isVisible: { type: Boolean, default: true },
    href: { type: String, maxlength: 500 },
    linkLabel: { type: String, maxlength: 80 },
    icon: {
      type: String,
      enum: ALLOWED_FEATURE_ICONS,
      default: "CheckCircle",
    },
    image: mediaReference(),
  },
  { _id: false }
);

const featureSectionSchema = new Schema(
  {
    heading: { type: String, trim: true, maxlength: 200, default: "" },
    description: { type: String, trim: true, maxlength: 5000, default: "" },
    items: { type: [featureItemSchema], default: [] },
    isVisible: { type: Boolean, default: true },
  },
  { _id: false }
);

const gallerySchema = new Schema(
  {
    heading: { type: String, trim: true, maxlength: 200, default: "Gallery" },
    images: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    isVisible: { type: Boolean, default: true },
  },
  { _id: false }
);

const ctaSchema = new Schema(
  {
    heading: { type: String, trim: true, maxlength: 200, default: "" },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    mobileImage: mediaReference(),
    backgroundImage: mediaReference(),
    buttons: { type: [buttonSchema], default: [] },
    isVisible: { type: Boolean, default: true },
  },
  { _id: false }
);

const seoSchema = new Schema(
  {
    metaTitle: { type: String, trim: true, maxlength: 70, default: "" },
    metaDescription: { type: String, trim: true, maxlength: 170, default: "" },
    keywords: { type: [String], default: [] },
    ogImage: mediaReference(),
    noIndex: { type: Boolean, default: false },
  },
  { _id: false }
);

const serviceSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 150,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    shortDescription: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
    thumbnail: mediaReference(),
    banner: { type: bannerSchema, default: () => ({}) },
    overview: { type: overviewSchema, default: () => ({}) },
    highlights: featureSectionSchema,
    options: featureSectionSchema,
    process: featureSectionSchema,
    faqSettings: {
      heading: { type: String, maxlength: 200 },
      description: { type: String, maxlength: 5000 },
      includeGeneral: Boolean,
      openFirst: Boolean,
      isVisible: Boolean,
    },
    applications: {
      type: featureSectionSchema,
      default: () => ({ heading: "Charter Applications" }),
    },
    benefits: {
      type: featureSectionSchema,
      default: () => ({ heading: "Service Benefits" }),
    },
    gallery: { type: gallerySchema, default: () => ({}) },
    cta: { type: ctaSchema, default: () => ({}) },
    relatedServices: [{
      type: Schema.Types.ObjectId,
      ref: "Service",
    }],
    seo: { type: seoSchema, default: () => ({}) },
    mediaRefs: [{
      type: Schema.Types.ObjectId,
      ref: "Media",
    }],
    status: {
      type: String,
      enum: Object.values(SERVICE_STATUS),
      default: SERVICE_STATUS.DRAFT,
    },
    isFeatured: { type: Boolean, default: false },
    order: {
      type: Number,
      min: 0,
      max: SERVICE_LIMITS.MAX_ORDER,
      default: 0,
    },
    publishedAt: { type: Date, default: null },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

serviceSchema.index({ status: 1, order: 1 });
serviceSchema.index({ status: 1, isFeatured: 1, order: 1 });
serviceSchema.index({ mediaRefs: 1 });
serviceSchema.index({ relatedServices: 1 });
serviceSchema.index({ createdAt: -1 });

export const Service = mongoose.models.Service || mongoose.model("Service", serviceSchema);
