import { createContext, useContext, useEffect } from "react";
import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getServices, getServiceOptions } from "../api/serviceApi";

const load = (signal, key) => getServices(JSON.parse(key), signal);

export const DirectoryContext = createContext(null);

export function useDirectory(enabled = true) {
  const { activate, resource } = useContext(DirectoryContext);
  useEffect(() => {
    if (enabled) activate(true);
  }, [activate, enabled]);
  return { ...resource, loading: !resource.data && !resource.error };
}

export function useServices({ limit = 6, featuredOnly = false, all = false, enabled = true } = {}) {
  return usePublicResource(!enabled ? null : all ? getServiceOptions : load, all ? "" : JSON.stringify({ limit, isFeatured: featuredOnly || undefined }));
}
