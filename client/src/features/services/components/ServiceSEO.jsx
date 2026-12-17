import SEO from "@/shared/components/SEO";
import { usePublicPagePath } from "@/features/cms/hooks/usePublicPagePath";
import { APP_CONFIG } from "@/shared/constants/app.constants";
import { getServicePath } from "@/shared/constants/routes.constants";

export default function ServiceSEO({ service }) {
  const { path } = usePublicPagePath("services");
  const canonical = getServicePath(service.slug);
  const absolute = value => new URL(value, APP_CONFIG.SITE_URL).href;
  const crumbs = [["Home", "/"], ["Our Services", path], [service.title, canonical]];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        url: absolute(canonical),
        image: service.banner?.image?.url || service.thumbnail?.url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, href], index) => ({
          "@type": "ListItem", position: index + 1, name, item: absolute(href),
        })),
      },
    ],
  };

  return (
    <>
      <SEO page={{ ...service, description: service.shortDescription }} canonicalPath={canonical} />
      <script type="application/ld+json">{JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>
    </>
  );
}
