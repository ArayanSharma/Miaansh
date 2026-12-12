import * as authService from "./auth.service.js";
import {
  setAuthCookies,
  clearAuthCookies,
} from "./auth.utils.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const login = asyncHandler(async (req, res) => {
  const result = await authService.loginAdmin(req.body);

  setAuthCookies(res, result.accessToken, result.refreshToken);

  return res.status(200).json(
    new ApiResponse(200, result.admin, "Login successful")
  );
});

export const refresh = asyncHandler(async (req, res) => {
  const result = await authService.refreshSession(req.cookies?.refreshToken);

  setAuthCookies(res, result.accessToken, result.refreshToken);

  return res.status(200).json(
    new ApiResponse(200, null, "Session refreshed successfully")
  );
});

export const logout = asyncHandler(async (req, res) => {
  await authService.logoutAdmin(req.cookies?.refreshToken);
  clearAuthCookies(res);

  return res.status(200).json(
    new ApiResponse(200, null, "Logout successful")
  );
});

export const getMe = asyncHandler(async (req, res) => {
  const admin = await authService.getAdminProfile(req.admin._id);

  return res.status(200).json(
    new ApiResponse(200, admin, "Admin profile fetched successfully")
  );
});

export const updateProfile = asyncHandler(async (req, res) => {
  const admin = await authService.updateAdminProfile(req.admin._id, req.body);

  return res.status(200).json(
    new ApiResponse(200, admin, "Profile updated successfully")
  );
});

export const changePassword = asyncHandler(async (req, res) => {
  await authService.changeAdminPassword(req.admin._id, req.body);
  clearAuthCookies(res);

  return res.status(200).json(
    new ApiResponse(
      200,
      null,
      "Password changed successfully. Please login again."
    )
  );
});
