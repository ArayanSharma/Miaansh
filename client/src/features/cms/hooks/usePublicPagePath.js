import { createContext, useContext } from "react";
import { ROUTES } from "@/shared/constants/routes.constants";
import { usePageContent } from "./usePageContent";

const defaultPaths = { about: ROUTES.ABOUT, services: ROUTES.SERVICES, gallery: ROUTES.GALLERY };

export const PagePathsContext = createContext({ paths: defaultPaths, loading: false });

export function usePublicPagePath(pageKey) {
  const { paths, loading } = useContext(PagePathsContext);
  return { path: paths[pageKey] || defaultPaths[pageKey], loading };
}

export function useRoutedPage(pageKey, resolved) {
  const { path, loading } = usePublicPagePath(pageKey);
  const redirect = !resolved && path !== defaultPaths[pageKey] ? path : null;
  const resource = usePageContent(redirect || resolved ? null : path.slice(1));
  const result = resolved ?? resource;

  // The default slug may return 404 before navigation supplies its replacement.
  const awaitingAlias = !resolved && loading && result.error?.response?.status === 404;
  return { ...result, redirect, loading: result.loading || awaitingAlias };
}
