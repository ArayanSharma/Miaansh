import { getPublicData } from "@/api/axiosInstance";

export const getSettings = (signal) => getPublicData("/settings", { signal });
