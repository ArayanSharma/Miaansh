import { createContext, useContext } from "react";
import { ROUTES } from "@/shared/constants/routes.constants";

const defaultPaths = { about: ROUTES.ABOUT, services: ROUTES.SERVICES, gallery: ROUTES.GALLERY };

export const PagePathsContext = createContext({ paths: defaultPaths, loading: false });

export function usePublicPagePath(pageKey) {
  const { paths, loading, links } = useContext(PagePathsContext);
  return { path: paths[pageKey] || defaultPaths[pageKey], visible: !links || links.some((page) => page.pageKey === pageKey), loading };
}

export const useAboutPath = () => usePublicPagePath("about");
