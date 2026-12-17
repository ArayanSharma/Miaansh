import mongoose from "mongoose";

import { SETTINGS_KEY, DEFAULT_SETTINGS, SETTINGS_LIMITS } from "./settings.constants.js";

const { Schema } = mongoose;

const mediaField = () => ({ type: Schema.Types.ObjectId, ref: "Media", default: null });
const textField = (maxlength, defaultValue = "") => ({ type: String, trim: true, maxlength, default: defaultValue });

const generalSchema = new Schema({
  siteName: { type: String, required: true, trim: true, maxlength: 150, default: "Miaansh Aviation" },
  tagline: textField(200),
  description: textField(3000),
}, { _id: false });

const brandingSchema = new Schema({
  logo: mediaField(), footerLogo: mediaField(), favicon: mediaField(),
}, { _id: false });

const phoneSchema = new Schema({
  label: textField(80),
  number: { type: String, required: true, trim: true, maxlength: 20 },
}, { _id: false });

const emailSchema = new Schema({
  label: textField(80),
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
}, { _id: false });

const contactSchema = new Schema({
  phones: { type: [phoneSchema], default: [] },
  emails: { type: [emailSchema], default: [] },
  whatsapp: textField(20),
}, { _id: false });

const officeSchema = new Schema({
  address: textField(1000), city: textField(100), state: textField(100),
  country: textField(100, "India"), postalCode: textField(20),
  businessHours: textField(500), mapUrl: textField(2000), mapEmbedUrl: textField(3000),
}, { _id: false });

const socialSchema = new Schema({
  facebook: textField(500), instagram: textField(500), linkedin: textField(500),
  youtube: textField(500), x: textField(500),
}, { _id: false });

const headerSchema = new Schema({
  showNavigation: { type: Boolean, default: true },
  showCTA: { type: Boolean, default: true },
  ctaText: textField(80, "Request a Charter"),
  ctaLink: textField(500, "/request-charter"),
}, { _id: false });

const quickLinkSchema = new Schema({
  label: { type: String, required: true, trim: true, maxlength: 100 },
  href: { type: String, required: true, trim: true, maxlength: 500 },
  target: { type: String, enum: ["_self", "_blank"], default: "_self" },
  isVisible: { type: Boolean, default: true },
  order: { type: Number, min: 0, max: 1000, default: 0 },
}, { _id: false });

const footerSchema = new Schema({
  description: textField(3000),
  copyrightText: textField(300, DEFAULT_SETTINGS.footer.copyrightText),
  showSocialLinks: { type: Boolean, default: true },
  showContactInfo: { type: Boolean, default: true },
  quickLinks: { type: [quickLinkSchema], default: [] },
}, { _id: false });

const seoSchema = new Schema({
  metaTitle: textField(70), metaDescription: textField(170),
  keywords: { type: [String], default: [] }, ogImage: mediaField(),
  noIndex: { type: Boolean, default: false },
}, { _id: false });

const legalSchema = new Schema({
  privacyPolicyUrl: textField(2000),
  privacyPolicy: textField(SETTINGS_LIMITS.MAX_LEGAL_CONTENT),
  termsAndConditions: textField(SETTINGS_LIMITS.MAX_LEGAL_CONTENT),
  lastUpdatedAt: { type: Date, default: null },
}, { _id: false });

const announcementSchema = new Schema({
  isVisible: { type: Boolean, default: false },
  message: textField(500), link: textField(500),
}, { _id: false });

const configurationSchema = new Schema({
  maintenanceMode: { type: Boolean, default: false },
  maintenanceMessage: textField(1000, DEFAULT_SETTINGS.configuration.maintenanceMessage),
  announcement: { type: announcementSchema, default: () => ({}) },
}, { _id: false });

const settingsSchema = new mongoose.Schema({
  key: { type: String, enum: [SETTINGS_KEY], default: SETTINGS_KEY, required: true, unique: true, immutable: true },
  general: { type: generalSchema, default: () => ({}) },
  branding: { type: brandingSchema, default: () => ({}) },
  contact: { type: contactSchema, default: () => ({}) },
  office: { type: officeSchema, default: () => ({}) },
  social: { type: socialSchema, default: () => ({}) },
  header: { type: headerSchema, default: () => ({}) },
  footer: { type: footerSchema, default: () => ({}) },
  seo: { type: seoSchema, default: () => ({}) },
  legal: { type: legalSchema, default: () => ({}) },
  configuration: { type: configurationSchema, default: () => ({}) },
  mediaRefs: [{ type: Schema.Types.ObjectId, ref: "Media" }],
  updatedBy: { type: Schema.Types.ObjectId, ref: "Admin", default: null },
  revision: { type: Number, default: 0, min: 0 },
}, { timestamps: true, versionKey: false });

settingsSchema.index({ mediaRefs: 1 });

export const Settings = mongoose.models.Settings || mongoose.model("Settings", settingsSchema);
