import mongoose from "mongoose";

const schema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  status: { type: String, enum: ["subscribed", "unsubscribed"], default: "subscribed" },
  source: { type: String, enum: ["blogs", "article"], required: true },
  consentAccepted: { type: Boolean, required: true },
  consentAcceptedAt: { type: Date, required: true },
  privacyText: { type: String, required: true, maxlength: 500 },
  subscribedAt: { type: Date, required: true },
  unsubscribedAt: Date,
}, { timestamps: true, versionKey: false });

export const Newsletter = mongoose.models.Newsletter || mongoose.model("Newsletter", schema);
