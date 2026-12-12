import { getPublicData } from "@/api/axiosInstance";

export const getGallery = (signal, key) => getPublicData("/gallery", { signal, params: JSON.parse(key) });
export const getGalleryCategories = (signal) => getPublicData("/gallery/categories", { signal });
