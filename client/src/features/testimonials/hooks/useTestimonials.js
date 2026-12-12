import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getTestimonials } from "../api/testimonialApi";

export function useTestimonials({ limit = 6, featuredOnly = false }) {
  return usePublicResource(getTestimonials, JSON.stringify({ limit, featuredOnly }));
}
