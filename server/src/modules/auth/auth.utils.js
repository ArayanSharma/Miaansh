import jwt from "jsonwebtoken";
import crypto from "node:crypto";

import { env } from "../../config/env.js";

export const ACCESS_TOKEN_AGE = 15 * 60 * 1000;
export const REFRESH_TOKEN_AGE = 7 * 24 * 60 * 60 * 1000;

export const generateAccessToken = (adminId, sessionId) => {
  return jwt.sign(
    {
      sub: adminId.toString(),
      sid: sessionId.toString(),
      type: "access",
    },
    env.JWT_ACCESS_SECRET,
    { expiresIn: "15m", algorithm: "HS256" }
  );
};

export const generateRefreshToken = (adminId, sessionId) => {
  return jwt.sign(
    {
      sub: adminId.toString(),
      sid: sessionId.toString(),
      type: "refresh",
      jti: crypto.randomUUID(),
    },
    env.JWT_REFRESH_SECRET,
    { expiresIn: "7d", algorithm: "HS256" }
  );
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.JWT_ACCESS_SECRET, { algorithms: ["HS256"] });
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, env.JWT_REFRESH_SECRET, { algorithms: ["HS256"] });
};

export const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};

export const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    ...cookieOptions,
    maxAge: ACCESS_TOKEN_AGE,
  });

  res.cookie("refreshToken", refreshToken, {
    ...cookieOptions,
    maxAge: REFRESH_TOKEN_AGE,
  });
};

export const clearAuthCookies = (res) => {
  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);
};
