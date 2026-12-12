import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getBanners } from "../api/bannerApi";

export const useBanners = (placement) => usePublicResource(getBanners, placement);
