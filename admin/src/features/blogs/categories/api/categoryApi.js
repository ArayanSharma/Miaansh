import axiosInstance from "@/api/axiosInstance";
import { cleanParams } from "@/shared/utils/cleanParams";

const BASE_URL = "/admin/blogs/categories";

export const blogCategoryApi = {
  getAll: async (params = {}, signal) => {
    const { data } = await axiosInstance.get(BASE_URL, {
      params: cleanParams(params),
      signal,
    });

    return data.data;
  },

  create: async (payload) => {
    const { data } = await axiosInstance.post(
      BASE_URL,
      payload
    );

    return data.data;
  },

  update: async (id, payload) => {
    const { data } = await axiosInstance.patch(
      `${BASE_URL}/${id}`,
      payload
    );

    return data.data;
  },

  updateStatus: async (id, status) => {
    const { data } = await axiosInstance.patch(
      `${BASE_URL}/${id}/status`,
      { status }
    );

    return data.data;
  },

  remove: async (id) => {
    const { data } = await axiosInstance.delete(
      `${BASE_URL}/${id}`
    );

    return data.data;
  },
};
