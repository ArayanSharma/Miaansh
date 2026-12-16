import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getBlogs, getBlogCategories } from "../api/blogApi";

export function useBlogs({ limit = 3, featuredOnly = false, search, category, page }) {
  const params = {
    limit,
    page,
    search: search || undefined,
    category: category || undefined,
    isFeatured: featuredOnly || undefined,
    sort: "order",
  };
  return usePublicResource(getBlogs, JSON.stringify(params));
}

export const useBlogCategories = () => usePublicResource(getBlogCategories);
