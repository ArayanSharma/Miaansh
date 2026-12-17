import mongoose from "mongoose";

import {
  ENQUIRY_STATUS,
  ENQUIRY_SOURCE,
  TRIP_TYPE,
  ENQUIRY_LIMITS,
} from "./enquiry.constants.js";

const noteSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: ENQUIRY_LIMITS.MAX_NOTE,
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
      enum: Object.values(ENQUIRY_STATUS),
      default: null,
    },
    to: {
      type: String,
      enum: Object.values(ENQUIRY_STATUS),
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

const enquirySchema = new mongoose.Schema(
  {
    submissionKey: { type: String, select: false, immutable: true, unique: true, sparse: true },
    referenceNumber: { type: String, required: true, unique: true, immutable: true },
    name: { type: String, required: true, trim: true, maxlength: ENQUIRY_LIMITS.MAX_NAME },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: ENQUIRY_LIMITS.MAX_EMAIL },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    company: { type: String, trim: true, maxlength: 150, default: "" },
    service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", default: null },
    serviceTitle: { type: String, default: "" },
    departure: { type: String, trim: true, maxlength: ENQUIRY_LIMITS.MAX_LOCATION, default: "" },
    destination: { type: String, trim: true, maxlength: ENQUIRY_LIMITS.MAX_LOCATION, default: "" },
    tripType: {
      type: String,
      enum: Object.values(TRIP_TYPE),
      default: TRIP_TYPE.NOT_DECIDED,
    },
    travelDate: { type: Date, default: null },
    returnDate: { type: Date, default: null },
    passengers: {
      type: Number,
      min: 1,
      max: ENQUIRY_LIMITS.MAX_PASSENGERS,
      validate: (value) => value == null || Number.isInteger(value),
      default: null,
    },
    message: { type: String, trim: true, maxlength: ENQUIRY_LIMITS.MAX_MESSAGE, default: "" },
    source: {
      type: String,
      enum: Object.values(ENQUIRY_SOURCE),
      default: ENQUIRY_SOURCE.REQUEST_CHARTER,
    },
    status: {
      type: String,
      enum: Object.values(ENQUIRY_STATUS),
      default: ENQUIRY_STATUS.NEW,
    },
    notes: { type: [noteSchema], default: [] },
    statusHistory: { type: [statusHistorySchema], default: [] },
    isRead: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    consentAccepted: { type: Boolean, required: true },
    consentAcceptedAt: { type: Date, required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true, versionKey: false }
);

enquirySchema.index({ isArchived: 1, status: 1, createdAt: -1 });
enquirySchema.index({ isArchived: 1, isRead: 1, createdAt: -1 });
enquirySchema.index({ service: 1 });
enquirySchema.index({ email: 1 });
enquirySchema.index({ phone: 1 });
enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ travelDate: 1 });

export const Enquiry = mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema);
