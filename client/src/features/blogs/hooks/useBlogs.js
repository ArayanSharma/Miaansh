import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getBlogs } from "../api/blogApi";

export function useBlogs({ limit = 3, featuredOnly = false }) {
  return usePublicResource(getBlogs, JSON.stringify({ limit, isFeatured: featuredOnly || undefined, sort: "order" }));
}
