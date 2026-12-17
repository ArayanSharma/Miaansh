import { getPublicData } from "@/api/axiosInstance";

export const getSettings = (signal) => getPublicData("/settings", { signal });

export const getLegalSettings = (signal) => getPublicData("/settings/legal", { signal });
