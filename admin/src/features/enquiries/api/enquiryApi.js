import axiosInstance from "@/api/axiosInstance";
import { cleanParams } from "@/shared/utils/cleanParams";

const BASE_URL = "/admin/enquiries";

export const enquiryApi = {
  getAll: async (params = {}, signal) => {
    const { data } = await axiosInstance.get(BASE_URL, {
      params: cleanParams(params),
      signal,
    });

    return data.data;
  },

  getStats: async (signal) => {
    const { data } = await axiosInstance.get(
      `${BASE_URL}/stats`,
      { signal }
    );

    return data.data;
  },

  getById: async (id, signal) => {
    const { data } = await axiosInstance.get(
      `${BASE_URL}/${id}`,
      { signal }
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

  updateRead: async (id, isRead) => {
    const { data } = await axiosInstance.patch(
      `${BASE_URL}/${id}/read`,
      { isRead }
    );

    return data.data;
  },

  updateArchive: async (id, isArchived) => {
    const { data } = await axiosInstance.patch(
      `${BASE_URL}/${id}/archive`,
      { isArchived }
    );

    return data.data;
  },

  addNote: async (id, message) => {
    const { data } = await axiosInstance.post(
      `${BASE_URL}/${id}/notes`,
      { message }
    );

    return data.data;
  },

  exportCsv: async (params = {}) => {
    const { data } = await axiosInstance.get(
      `${BASE_URL}/export`,
      {
        params: cleanParams(params),
        responseType: "blob",
        timeout: 120000,
      }
    );

    return data;
  },
};
