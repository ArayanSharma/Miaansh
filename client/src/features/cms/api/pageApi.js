import { getPublicData } from "@/api/axiosInstance";

export const getNavigation = (signal) => getPublicData("/pages/navigation", { signal });

export const getPage = (signal, slug) => getPublicData(`/pages/${encodeURIComponent(slug)}`, { signal });
