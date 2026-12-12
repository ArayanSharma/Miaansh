import bcrypt from "bcrypt";
import mongoose from "mongoose";

import { Admin } from "./admin.model.js";
import { Session } from "./session.model.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { validateMediaReferences } from "../media/media.reference.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  hashToken,
  REFRESH_TOKEN_AGE,
} from "./auth.utils.js";

const AVATAR_FIELDS = "url altText width height format";

const sanitizeAdmin = (admin) => ({
  _id: admin._id,
  name: admin.name,
  email: admin.email,
  avatar: admin.avatar,
  isActive: admin.isActive,
  lastLogin: admin.lastLogin,
});

export const loginAdmin = async ({ email, password }) => {
  const admin = await Admin.findOne({ email, accountKey: "primary" }).select("+password");

  if (!admin || !admin.isActive) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, admin.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  const sessionId = new mongoose.Types.ObjectId();
  const accessToken = generateAccessToken(admin._id, sessionId);
  const refreshToken = generateRefreshToken(admin._id, sessionId);

  await Session.create({
    _id: sessionId,
    admin: admin._id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_AGE),
  });

  admin.lastLogin = new Date();
  await admin.save();
  await admin.populate("avatar", AVATAR_FIELDS);

  return {
    admin: sanitizeAdmin(admin),
    accessToken,
    refreshToken,
  };
};

export const refreshSession = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh token required");
  }

  let decoded;

  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw new ApiError(401, "Invalid or expired refresh token");
  }

  if (decoded.type !== "refresh") {
    throw new ApiError(401, "Invalid token type");
  }

  const admin = await Admin.findById(decoded.sub);

  if (!admin || !admin.isActive) {
    throw new ApiError(401, "Admin account unavailable");
  }

  const accessToken = generateAccessToken(admin._id, decoded.sid);
  const newRefreshToken = generateRefreshToken(admin._id, decoded.sid);

  const session = await Session.findOneAndUpdate(
    {
      _id: decoded.sid,
      admin: admin._id,
      tokenHash: hashToken(refreshToken),
      expiresAt: { $gt: new Date() },
    },
    {
      $set: {
        tokenHash: hashToken(newRefreshToken),
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_AGE),
      },
    },
    { new: true }
  );

  if (!session) {
    throw new ApiError(401, "Invalid or expired session");
  }

  return {
    accessToken,
    refreshToken: newRefreshToken,
  };
};

export const logoutAdmin = async (refreshToken) => {
  if (!refreshToken) return;

  await Session.deleteOne({
    tokenHash: hashToken(refreshToken),
  });
};

export const getAdminProfile = async (adminId) => {
  const admin = await Admin.findById(adminId).populate("avatar", AVATAR_FIELDS);

  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  return sanitizeAdmin(admin);
};

export const updateAdminProfile = async (adminId, data) => {
  if (data.avatar) {
    await validateMediaReferences([data.avatar]);
  }

  const updates = { name: data.name };
  if (data.email !== undefined) updates.email = data.email;
  if (data.avatar !== undefined) updates.avatar = data.avatar;

  let admin;

  try {
    admin = await Admin.findByIdAndUpdate(
      adminId,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate("avatar", AVATAR_FIELDS);
  } catch (error) {
    if (error.code === 11000 && error.keyPattern?.email) {
      throw new ApiError(409, "Email address is already in use");
    }

    throw error;
  }

  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  return sanitizeAdmin(admin);
};

export const changeAdminPassword = async (
  adminId,
  { currentPassword, newPassword }
) => {
  const admin = await Admin.findById(adminId).select("+password");

  if (!admin) {
    throw new ApiError(404, "Admin not found");
  }

  const isPasswordValid = await bcrypt.compare(currentPassword, admin.password);

  if (!isPasswordValid) {
    throw new ApiError(400, "Current password is incorrect");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 12);

  const result = await Admin.updateOne(
    { _id: adminId, password: admin.password },
    { $set: { password: hashedPassword } }
  );

  if (!result.modifiedCount) {
    throw new ApiError(409, "Password was already changed");
  }

  await Session.deleteMany({ admin: adminId });
};
