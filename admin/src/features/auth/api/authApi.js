import axiosInstance from "@/api/axiosInstance";

export const authApi = {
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

  getMe: async (signal) => {
    const response = await axiosInstance.get("/auth/me", {
      signal,
    });

    return response.data.data;
  },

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

  updateProfile: async (data) => {
    const response = await axiosInstance.patch(
      "/auth/profile",
      data
    );

    return response.data.data;
  },

  changePassword: async (data) => {
    const response = await axiosInstance.patch(
      "/auth/change-password",
      data
    );

    return response.data.data;
  },
};
