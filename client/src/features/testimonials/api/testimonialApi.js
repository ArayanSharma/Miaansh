import { getPublicData } from "@/api/axiosInstance";

export const getTestimonials = (signal, key) => getPublicData("/testimonials", { signal, params: JSON.parse(key) });
