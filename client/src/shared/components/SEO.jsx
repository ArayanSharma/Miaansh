import { useEffect } from "react";
import { useSettings } from "@/features/settings/hooks/useSettings";
import { APP_CONFIG } from "@/shared/constants/app.constants";

export default function SEO({ page, canonicalPath, article = false }) {
  const settings = useSettings();
  const siteNoIndex = settings?.seo?.noIndex;
  const fallbackImage = settings?.seo?.ogImage?.url || settings?.branding?.logo?.url;
  useEffect(() => {
    const seo = page.seo ?? {};
    const title = seo.metaTitle || `${page.title} | ${APP_CONFIG.NAME}`;
    const description = (seo.metaDescription || page.description || page.banner?.subheading || page.excerpt || "")
      .replace(/\s+/g, " ").trim().slice(0, 170);
    const image = seo.ogImage?.url || page.banner?.image?.url || page.thumbnail?.url || fallbackImage;
    const canonical = new URL(canonicalPath ?? (page.pageKey === "home" ? "/" : `/${encodeURIComponent(page.slug)}`), APP_CONFIG.SITE_URL).href;
    const previousTitle = document.title;
    document.title = title;

    const entries = [
      ["name", "description", description],
      ["name", "robots", siteNoIndex || seo.noIndex ? "noindex, follow" : ""],
      ["name", "keywords", seo.keywords?.join(", ")],
      ["property", "og:type", article ? "article" : "website"],
      ["property", "og:title", seo.ogTitle || title],
      ["property", "og:description", seo.ogDescription || description],
      ["property", "og:url", canonical],
      ["property", "og:image", image],
      ["name", "twitter:card", image ? "summary_large_image" : "summary"],
      ["name", "twitter:title", seo.ogTitle || title],
      ["name", "twitter:description", seo.ogDescription || description],
      ["name", "twitter:image", image],
    ];
    if (article) entries.push(
      ["name", "author", page.author?.name],
      ["property", "article:published_time", page.publishedAt],
      ["property", "article:modified_time", page.updatedAt],
    );
    const cleanups = [];
    for (const [attribute, name, value] of entries) {
      if (!value) continue;
      const existing = document.head.querySelector(`meta[${attribute}="${name}"]`);
      const tag = existing || document.createElement("meta");
      const previous = tag.getAttribute("content");
      tag.setAttribute(attribute, name);
      tag.setAttribute("content", value);
      if (!existing) document.head.append(tag);
      cleanups.push(() => {
        if (!existing) tag.remove();
        else if (previous === null) tag.removeAttribute("content");
        else tag.setAttribute("content", previous);
      });
    }

    const existingCanonical = document.head.querySelector('link[rel="canonical"]');
    const link = existingCanonical || document.createElement("link");
    const previousHref = link.getAttribute("href");
    link.rel = "canonical";
    link.href = canonical;
    if (!existingCanonical) document.head.append(link);

    return () => {
      cleanups.forEach((restore) => restore());
      if (!existingCanonical) link.remove();
      else if (previousHref === null) link.removeAttribute("href");
      else link.setAttribute("href", previousHref);
      document.title = previousTitle;
    };
  }, [page, siteNoIndex, fallbackImage, canonicalPath, article]);

  return null;
}
