import axiosInstance from "@/api/axiosInstance";

export const authApi = {
  // Admin login
  login: async (credentials) => {
    const response = await axiosInstance.post(
      "/auth/login",
      credentials,
      {
        skipAuthRefresh: true,
      }
    );

    return response.data.data;
  },

  // Get authenticated admin
  getMe: async (signal) => {
    const response = await axiosInstance.get("/auth/me", {
      signal,
    });

    return response.data.data;
  },

  // Admin logout
  logout: async () => {
    const response = await axiosInstance.post(
      "/auth/logout",
      {},
      {
        skipAuthRefresh: true,
      }
    );

    return response.data.data;
  },

  // Update admin profile
  updateProfile: async (data) => {
    const response = await axiosInstance.patch(
      "/auth/profile",
      data
    );

    return response.data.data;
  },

  // Change password
  changePassword: async (data) => {
    const response = await axiosInstance.patch(
      "/auth/change-password",
      data
    );

    return response.data.data;
  },
};
