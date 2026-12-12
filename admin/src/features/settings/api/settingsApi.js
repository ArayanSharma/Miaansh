import axiosInstance from "@/api/axiosInstance";

const BASE_URL = "/admin/settings";

export const settingsApi = {
  getAll: async (signal) => {
    const { data } = await axiosInstance.get(
      BASE_URL,
      { signal }
    );

    return data.data;
  },

  getGroup: async (group, signal) => {
    const { data } = await axiosInstance.get(
      `${BASE_URL}/${group}`,
      { signal }
    );

    return data.data;
  },

  updateGroup: async (group, payload) => {
    const { data } = await axiosInstance.patch(
      `${BASE_URL}/${group}`,
      payload
    );

    return data.data;
  },
};
