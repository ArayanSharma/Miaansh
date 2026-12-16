import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getGallery, getGalleryCategories } from "../api/galleryApi";

export function galleryKey({ category, page, limit = 8, featuredOnly = false }) {
  return JSON.stringify({ page, category: category || undefined, limit, isFeatured: featuredOnly || undefined });
}

export function useGallery(options) {
  return usePublicResource(getGallery, galleryKey(options));
}

export const useGalleryCategories = (enabled) => usePublicResource(enabled ? getGalleryCategories : null);
