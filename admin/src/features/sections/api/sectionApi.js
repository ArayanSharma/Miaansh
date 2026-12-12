import axiosInstance from "@/api/axiosInstance";

const BASE_URL = "/admin/sections";

export const sectionApi = {
  getPublicItems: async (path, signal) => {
    const response = await axiosInstance.get(path, { signal });
    const data = response.data.data;
    return Array.isArray(data) ? data : data.items;
  },

  getByPage: async (pageId, signal) => {
    const response = await axiosInstance.get(
      `${BASE_URL}/page/${pageId}`,
      { signal }
    );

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

  updateVisibility: async (id, isVisible) => {
    const response = await axiosInstance.patch(
      `${BASE_URL}/${id}/visibility`,
      { isVisible }
    );

    return response.data.data;
  },

  reorder: async (pageId, sections) => {
    const response = await axiosInstance.patch(
      `${BASE_URL}/page/${pageId}/reorder`,
      { sections }
    );

    return response.data.data;
  },
};
