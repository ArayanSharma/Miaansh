import { useEffect, useState } from "react";
import { sectionApi } from "../api/sectionApi";
import { HOMEPAGE_SECTIONS } from "../constants/homepageSections";

export function useHomepageContentStatus(sections, enabled) {
  const [result, setResult] = useState(null);
  const paths = enabled ? sections.flatMap(({ sectionKey, content }) => {
    const config = HOMEPAGE_SECTIONS[sectionKey];
    if (!config?.publicPath) return [];
    const featured = content?.featuredOnly && config.featuredParam ? `&${config.featuredParam}=true` : "";
    return [[sectionKey, config.publicPath + featured]];
  }) : [];
  const key = JSON.stringify(paths);

  useEffect(() => {
    const checks = JSON.parse(key);
    if (!checks.length) return;
    const controller = new AbortController();
    Promise.all(checks.map(async ([sectionKey, path]) => {
      try {
        const items = await sectionApi.getPublicItems(path, controller.signal);
        return [sectionKey, items.length ? "available" : "empty"];
      } catch {
        return [sectionKey, "error"];
      }
    })).then((entries) => {
      if (!controller.signal.aborted) setResult({ key, status: Object.fromEntries(entries) });
    });
    return () => controller.abort();
  }, [key, sections]);

  return result?.key === key ? result.status : {};
}
