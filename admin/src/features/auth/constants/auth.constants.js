export const AUTH_STATUS = Object.freeze({
  LOADING: "loading",
  AUTHENTICATED: "authenticated",
  UNAUTHENTICATED: "unauthenticated",
  ERROR: "error",
});

export const AUTH_MESSAGES = Object.freeze({
  SESSION_EXPIRED:
    "Your session has expired. Please login again.",

  LOGIN_SUCCESS:
    "Login successful.",

  LOGOUT_SUCCESS:
    "Logged out successfully.",

  PROFILE_UPDATED:
    "Profile updated successfully.",

  PASSWORD_CHANGED:
    "Password changed successfully. Please login again.",

  SESSION_ERROR:
    "Unable to verify your session. Please try again.",
});
