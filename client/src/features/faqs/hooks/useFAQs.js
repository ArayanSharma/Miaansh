import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getFAQs } from "../api/faqApi";

export function useFAQs({ limit = 10, featuredOnly = false } = {}) {
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);

  return usePublicResource(
    getFAQs,
    JSON.stringify({ limit: safeLimit, featuredOnly: Boolean(featuredOnly) })
  );
}
