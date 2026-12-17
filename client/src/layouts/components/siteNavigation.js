import { ROUTES } from "@/shared/constants/routes.constants";

import { usePublicPagePath } from "@/features/cms/hooks/useAboutPath";

export const PRIMARY_LINKS = [
  { label: "Home", to: ROUTES.HOME },
  { label: "About Us", to: ROUTES.ABOUT },
  { label: "Our Services", to: ROUTES.SERVICES },
  { label: "Gallery", to: ROUTES.GALLERY },
  { label: "Blogs", to: ROUTES.BLOGS },
  { label: "Contact Us", to: ROUTES.CONTACT },
];

export function usePrimaryLinks() {
  const { path, visible } = usePublicPagePath("gallery");
  return PRIMARY_LINKS
    .filter((link) => visible || link.to !== ROUTES.GALLERY)
    .map((link) => link.to === ROUTES.GALLERY ? { ...link, to: path } : link);
}
