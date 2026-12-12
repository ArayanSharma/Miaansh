import axiosInstance from "@/api/axiosInstance";

import { cleanParams } from "@/shared/utils/cleanParams";

const BASE_URL = "/admin/pages";

export const pageApi = {
  getAll: async (params = {}, signal) => {
    const response = await axiosInstance.get(BASE_URL, {
      params: cleanParams(params),
      signal,
    });

    return response.data.data;
  },

  getById: async (id, signal) => {
    const response = await axiosInstance.get(
      `${BASE_URL}/${id}`,
      { signal }
    );

    return response.data.data;
  },

  update: async (id, data) => {
    const response = await axiosInstance.patch(
      `${BASE_URL}/${id}`,
      data
    );

    return response.data.data;
  },

  updateStatus: async (id, status) => {
    const response = await axiosInstance.patch(
      `${BASE_URL}/${id}/status`,
      { status }
    );

    return response.data.data;
  },
};
