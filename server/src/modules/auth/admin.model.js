import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    accountKey: {
      type: String,
      default: "primary",
      enum: ["primary"],
      required: true,
      unique: true,
      immutable: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    avatar: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Media",
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema);
