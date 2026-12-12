import { createContext, useContext } from "react";
import { ROUTES } from "@/shared/constants/routes.constants";

const defaultPaths = { about: ROUTES.ABOUT, services: ROUTES.SERVICES };

export const PagePathsContext = createContext({ paths: defaultPaths, loading: false });

export function usePublicPagePath(pageKey) {
  const { paths, loading } = useContext(PagePathsContext);
  return { path: paths[pageKey] || defaultPaths[pageKey], loading };
}

export const useAboutPath = () => usePublicPagePath("about");
