import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getGallery, getGalleryCategories } from "../api/galleryApi";

export function useGallery({ category, limit = 8, featuredOnly = false }) {
  const params = { category: category || undefined, limit, isFeatured: featuredOnly || undefined };
  return usePublicResource(getGallery, JSON.stringify(params));
}

export const useGalleryCategories = (enabled) => usePublicResource(enabled ? getGalleryCategories : null);
