import mongoose from "mongoose";

import { FAQ_STATUS, FAQ_SCOPE, FAQ_LIMITS } from "./faq.constants.js";

const faqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: FAQ_LIMITS.MAX_QUESTION,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
      maxlength: FAQ_LIMITS.MAX_ANSWER,
    },
    scope: {
      type: String,
      enum: Object.values(FAQ_SCOPE),
      default: FAQ_SCOPE.GENERAL,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      default: null,
    },
    status: {
      type: String,
      enum: Object.values(FAQ_STATUS),
      default: FAQ_STATUS.INACTIVE,
    },
    isFeatured: { type: Boolean, default: false },
    order: {
      type: Number,
      min: 0,
      max: FAQ_LIMITS.MAX_ORDER,
      default: 0,
      validate: Number.isInteger,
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

faqSchema.pre("validate", function () {
  if (this.scope === FAQ_SCOPE.SERVICE && !this.service) {
    this.invalidate("service", "Service is required for service-specific FAQs");
  }

  if (this.scope === FAQ_SCOPE.GENERAL && this.service) {
    this.invalidate("service", "General FAQs cannot reference a service");
  }
});

faqSchema.index({ status: 1, scope: 1, order: 1 });
faqSchema.index({ service: 1, status: 1, order: 1 });
faqSchema.index({ status: 1, scope: 1, isFeatured: 1, order: 1 });
faqSchema.index({ createdAt: -1 });

export const FAQ = mongoose.models.FAQ || mongoose.model("FAQ", faqSchema);
