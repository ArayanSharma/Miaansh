import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getBlog } from "../api/blogApi";

export function useBlogDetails(slug) {
  const valid = slug.length <= 200 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    && !["categories", "featured", "search", "all"].includes(slug);
  return usePublicResource(valid ? getBlog : null, slug);
}
