import { getPublicData } from "@/api/axiosInstance";

export const getFAQs = (signal, key) => getPublicData("/faqs", { signal, params: JSON.parse(key) });
