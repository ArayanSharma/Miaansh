import { createContext, useContext } from "react";
import { ROUTES } from "@/shared/constants/routes.constants";

const defaultPaths = { about: ROUTES.ABOUT, services: ROUTES.SERVICES, gallery: ROUTES.GALLERY };

export const PagePathsContext = createContext({ paths: defaultPaths, loading: false });

export function usePublicPagePath(pageKey) {
  const { paths, loading, galleryVisible } = useContext(PagePathsContext);
  return { path: paths[pageKey] || defaultPaths[pageKey], visible: pageKey !== "gallery" || galleryVisible !== false, loading };
}

export const useAboutPath = () => usePublicPagePath("about");
