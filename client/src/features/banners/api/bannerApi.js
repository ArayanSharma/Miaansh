import { getPublicData } from "@/api/axiosInstance";

export const getBanners = (signal, placement) => getPublicData("/banners", { signal, params: { placement } });
