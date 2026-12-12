import axios from "axios";

export const getErrorMessage = (
  error,
  fallback = "Something went wrong. Please try again."
) => {
  if (!error) {
    return fallback;
  }

  if (axios.isCancel(error)) {
    return "Request cancelled";
  }

  if (
    error.code === "ECONNABORTED" ||
    error.code === "ETIMEDOUT"
  ) {
    return "Request timed out. Please try again.";
  }

  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Unable to connect to the server.";
    }

    const status = error.response.status;
    const data = error.response.data;

    // Avoid exposing internal server errors
    if (status >= 500) {
      return "Server error. Please try again later.";
    }

    // Backend error message
    if (
      typeof data?.message === "string" &&
      data.message.trim()
    ) {
      return data.message;
    }

    switch (status) {
      case 400:
        return "Invalid request data.";

      case 401:
        return "Authentication required.";

      case 403:
        return "Access denied.";

      case 404:
        return "Requested resource not found.";

      case 409:
        return "Data conflict. Please refresh and try again.";

      case 413:
        return "Uploaded file is too large.";

      case 415:
        return "Unsupported file type.";

      case 422:
        return "Validation failed.";

      case 429:
        return "Too many requests. Please try again later.";

      default:
        return fallback;
    }
  }

  return fallback;
};
