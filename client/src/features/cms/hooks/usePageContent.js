import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getPage } from "../api/pageApi";

export const usePageContent = (slug) => usePublicResource(slug ? getPage : null, slug);
