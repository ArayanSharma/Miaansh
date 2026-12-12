import axios from "axios";

import { APP_CONFIG } from "@/shared/constants/app.constants";

import { emitAuthExpired } from "./authEvents";

const config = {
  baseURL: APP_CONFIG.API_BASE_URL,

  timeout: APP_CONFIG.API_TIMEOUT,

  withCredentials: true,

  headers: {
    Accept: "application/json",
  },
};

const axiosInstance = axios.create(config);
const refreshInstance = axios.create(config);

// Concurrent 401 responses share one refresh so the rotating token is used once.
let refreshPromise = null;

const refreshAccessToken = () => {
  if (!refreshPromise) {
    refreshPromise = refreshInstance
      .post("/auth/refresh")
      .catch((error) => {
        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          emitAuthExpired();
        }

        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    if (
      axios.isCancel(error) ||
      !originalRequest ||
      error.response?.status !== 401
    ) {
      return Promise.reject(error);
    }

    // Skip refresh for selected requests
    if (originalRequest.skipAuthRefresh) {
      return Promise.reject(error);
    }

    // Prevent infinite retry
    if (originalRequest._retry) {
      emitAuthExpired();

      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      await refreshAccessToken();

      // Do not retry cancelled requests
      if (originalRequest.signal?.aborted) {
        return Promise.reject(
          new axios.CanceledError("Request cancelled")
        );
      }

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  }
);

export default axiosInstance;
