import mongoose from "mongoose";

import {
  CONTACT_STATUS,
  CONTACT_SOURCE,
  CONTACT_LIMITS,
} from "./contact.constants.js";

const noteSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: CONTACT_LIMITS.MAX_NOTE,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

const statusHistorySchema = new mongoose.Schema(
  {
    from: {
      type: String,
      enum: Object.values(CONTACT_STATUS),
      default: null,
    },
    to: {
      type: String,
      enum: Object.values(CONTACT_STATUS),
      required: true,
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const contactSchema = new mongoose.Schema(
  {
    referenceNumber: { type: String, required: true, unique: true, immutable: true },
    name: { type: String, required: true, trim: true, maxlength: CONTACT_LIMITS.MAX_NAME },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: CONTACT_LIMITS.MAX_EMAIL },
    phone: { type: String, trim: true, maxlength: 20, default: "" },
    subject: { type: String, required: true, trim: true, maxlength: CONTACT_LIMITS.MAX_SUBJECT },
    message: { type: String, required: true, trim: true, maxlength: CONTACT_LIMITS.MAX_MESSAGE },
    source: {
      type: String,
      enum: Object.values(CONTACT_SOURCE),
      default: CONTACT_SOURCE.CONTACT,
    },
    status: {
      type: String,
      enum: Object.values(CONTACT_STATUS),
      default: CONTACT_STATUS.NEW,
    },
    isRead: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    notes: { type: [noteSchema], default: [] },
    statusHistory: { type: [statusHistorySchema], default: [] },
    consentAccepted: { type: Boolean, required: true },
    consentAcceptedAt: { type: Date, required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true, versionKey: false }
);

contactSchema.index({ isArchived: 1, status: 1, createdAt: -1 });
contactSchema.index({ isArchived: 1, isRead: 1, createdAt: -1 });
contactSchema.index({ email: 1 });
contactSchema.index({ createdAt: -1 });

export const Contact = mongoose.models.Contact || mongoose.model("Contact", contactSchema);
