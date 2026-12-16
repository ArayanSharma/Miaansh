import { getPublicData } from "@/api/axiosInstance";

export const getBlogs = (signal, key) => getPublicData("/blogs", { signal, params: JSON.parse(key) });

export const getBlogCategories = (signal) => getPublicData("/blogs/categories", { signal });
