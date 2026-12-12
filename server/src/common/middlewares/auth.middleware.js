import { Admin } from "../../modules/auth/admin.model.js";
import { Session } from "../../modules/auth/session.model.js";
import { verifyAccessToken } from "../../modules/auth/auth.utils.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const authenticate = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.accessToken;

  if (!token) {
    throw new ApiError(401, "Authentication required");
  }

  let decoded;

  try {
    decoded = verifyAccessToken(token);
  } catch {
    throw new ApiError(401, "Invalid or expired access token");
  }

  if (decoded.type !== "access") {
    throw new ApiError(401, "Invalid token type");
  }

  const session = await Session.findOne({
    _id: decoded.sid,
    admin: decoded.sub,
    expiresAt: { $gt: new Date() },
  });

  if (!session) {
    throw new ApiError(401, "Session expired");
  }

  const admin = await Admin.findById(decoded.sub);

  if (!admin || !admin.isActive) {
    throw new ApiError(401, "Admin account unavailable");
  }

  req.admin = admin;
  req.sessionId = session._id;
  return next();
});
