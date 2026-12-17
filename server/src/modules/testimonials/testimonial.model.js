import mongoose from "mongoose";

import {
  TESTIMONIAL_STATUS,
  TESTIMONIAL_LIMITS,
} from "./testimonial.constants.js";

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: TESTIMONIAL_LIMITS.MAX_NAME,
    },
    designation: {
      type: String,
      trim: true,
      maxlength: TESTIMONIAL_LIMITS.MAX_DESIGNATION,
      default: "",
    },
    company: {
      type: String,
      trim: true,
      maxlength: TESTIMONIAL_LIMITS.MAX_COMPANY,
      default: "",
    },
    avatar: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Media",
      default: null,
    },
    coverImage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Media",
      default: null,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: TESTIMONIAL_LIMITS.MAX_MESSAGE,
    },
    rating: {
      type: Number,
      min: TESTIMONIAL_LIMITS.MIN_RATING,
      max: TESTIMONIAL_LIMITS.MAX_RATING,
      validate: {
        validator: (value) => value == null || Number.isInteger(value),
        message: "Rating must be an integer",
      },
      default: null,
    },
    status: {
      type: String,
      enum: Object.values(TESTIMONIAL_STATUS),
      default: TESTIMONIAL_STATUS.INACTIVE,
    },
    isFeatured: { type: Boolean, default: false },
    order: {
      type: Number,
      min: 0,
      max: TESTIMONIAL_LIMITS.MAX_ORDER,
      default: 0,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
  },
  { timestamps: true, versionKey: false }
);

testimonialSchema.index({ status: 1, order: 1 });
testimonialSchema.index({ status: 1, isFeatured: 1, order: 1 });
testimonialSchema.index({ avatar: 1 });
testimonialSchema.index({ coverImage: 1 });
testimonialSchema.index({ createdAt: -1 });

export const Testimonial = mongoose.models.Testimonial
  || mongoose.model("Testimonial", testimonialSchema);
