import axiosInstance from "@/api/axiosInstance";

import { MEDIA_CONFIG } from "../constants/media.constants";

const BASE_URL = "/admin/media";

export const mediaApi = {
  archive: (id) => axiosInstance.delete(`${BASE_URL}/${id}`),

  getAll: async (params = {}, signal) => {
    const response = await axiosInstance.get(BASE_URL, {
      params,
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

  upload: async (file, metadata, onProgress) => {
    const formData = new FormData();

    formData.append("image", file);
    formData.append("folder", metadata.folder);
    formData.append("title", metadata.title || "");
    formData.append("altText", metadata.altText || "");

    const response = await axiosInstance.post(
      `${BASE_URL}/upload`,
      formData,
      {
        timeout: MEDIA_CONFIG.UPLOAD_TIMEOUT,
        onUploadProgress: onProgress,
      }
    );

    return response.data.data;
  },

  uploadMultiple: async (files, metadata, onProgress) => {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append("images", file);
    });

    formData.append("folder", metadata.folder);
    formData.append("title", metadata.title || "");
    formData.append("altText", metadata.altText || "");

    const response = await axiosInstance.post(
      `${BASE_URL}/upload-multiple`,
      formData,
      {
        timeout: MEDIA_CONFIG.UPLOAD_TIMEOUT,
        onUploadProgress: onProgress,
      }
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

  replace: async (id, file, onProgress) => {
    const formData = new FormData();

    formData.append("image", file);

    const response = await axiosInstance.patch(
      `${BASE_URL}/${id}/replace`,
      formData,
      {
        timeout: MEDIA_CONFIG.UPLOAD_TIMEOUT,
        onUploadProgress: onProgress,
      }
    );

    return response.data.data;
  },
};
