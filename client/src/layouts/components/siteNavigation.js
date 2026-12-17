import { useContext } from "react";
import { PagePathsContext } from "@/features/cms/hooks/usePublicPagePath";

const labels = {
  home: "Home",
  about: "About Us",
  services: "Our Services",
  gallery: "Gallery",
  blogs: "Blogs",
  contact: "Contact Us",
};

export function usePrimaryLinks() {
  const { links } = useContext(PagePathsContext);
  return (links ?? []).map(({ pageKey, title, path }) => ({
    label: labels[pageKey] || title,
    to: path,
  }));
}
