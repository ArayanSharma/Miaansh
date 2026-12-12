import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getServices, getServiceOptions } from "../api/serviceApi";

const load = (signal, key) => getServices(JSON.parse(key), signal);

export function useServices({ limit = 6, featuredOnly = false, all = false } = {}) {
  return usePublicResource(all ? getServiceOptions : load, all ? "" : JSON.stringify({ limit, isFeatured: featuredOnly || undefined }));
}
