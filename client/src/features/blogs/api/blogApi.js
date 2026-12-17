import { getPublicData } from "@/api/axiosInstance";

export const getBlogs = (signal, key) => getPublicData("/blogs", { signal, params: JSON.parse(key) });

export const getBlogCategories = (signal) => getPublicData("/blogs/categories", { signal });

export const getBlog = (signal, slug) => getPublicData(`/blogs/${encodeURIComponent(slug)}`, { signal });

export const getRelatedBlogs = (signal, slug) =>
  getPublicData(`/blogs/${encodeURIComponent(slug)}/related`, { signal, params: { limit: 3 } });
