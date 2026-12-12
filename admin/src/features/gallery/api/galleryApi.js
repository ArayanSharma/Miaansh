import axiosInstance from "@/api/axiosInstance";
import { cleanParams } from "@/shared/utils/cleanParams";

const BASE_URL = "/admin/gallery";

export const galleryApi = {
  getAll: async (params = {}, signal) => {
    const { data } = await axiosInstance.get(BASE_URL, {
      params: cleanParams(params),
      signal,
    });

    return data.data;
  },

  getById: async (id, signal) => {
    const { data } = await axiosInstance.get(
      `${BASE_URL}/${id}`,
      { signal }
    );

    return data.data;
  },

  create: async (payload) => {
    const { data } = await axiosInstance.post(
      BASE_URL,
      payload
    );

    return data.data;
  },

  createBulk: async (payload) => {
    const items = Array.isArray(payload.items)
      ? payload.items
      : (payload.images || []).map((image, index) => ({
          title: payload.titlePrefix?.trim()
            ? `${payload.titlePrefix.trim()} ${index + 1}`
            : `Gallery Image ${index + 1}`,
          image,
          category: payload.category,
          status: payload.status || "inactive",
        }));

    const { data } = await axiosInstance.post(
      `${BASE_URL}/bulk`,
      { items }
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

  updateFeatured: async (id, isFeatured) => {
    const { data } = await axiosInstance.patch(
      `${BASE_URL}/${id}/featured`,
      { isFeatured }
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
