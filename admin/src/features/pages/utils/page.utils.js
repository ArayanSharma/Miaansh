import {
  DEFAULT_PAGE_VALUES,
  PAGE_KEYS,
} from "../constants/page.constants";

export function getMediaId(media) {
  if (!media) return null;

  return typeof media === "string"
    ? media
    : media._id || null;
}

export function normalizePageValues(page) {
  return {
    title: page.title || "",

    slug: page.slug || "",

    description: page.description || "",

    order: page.order ?? 1,

    showInNavigation: page.showInNavigation ?? true,

    banner: {
      ...DEFAULT_PAGE_VALUES.banner,

      heading: page.banner?.heading || "",

      subheading: page.banner?.subheading || "",

      image: getMediaId(page.banner?.image),
      ...(page.pageKey === PAGE_KEYS.CONTACT && {
        caption: page.banner?.caption || "",
        eyebrow: page.banner?.eyebrow || "",
        helpEyebrow: page.banner?.helpEyebrow || "",
      }),
      ...(page.pageKey === PAGE_KEYS.GALLERY && {
        secondaryImage: getMediaId(page.banner?.secondaryImage),
        caption: page.banner?.caption || "",
      }),
      mobileImage: getMediaId(page.banner?.mobileImage),
      buttons: page.banner?.buttons ?? [],

      isVisible: page.banner?.isVisible ?? false,
    },

    seo: {
      ...DEFAULT_PAGE_VALUES.seo,

      metaTitle: page.seo?.metaTitle || "",

      metaDescription: page.seo?.metaDescription || "",

      keywords: page.seo?.keywords || [],

      ogImage: getMediaId(page.seo?.ogImage),

      noIndex: page.seo?.noIndex ?? false,
    },
  };
}

export function getPagePath(page) {
  return page.pageKey === PAGE_KEYS.HOME
    ? "/"
    : `/${page.slug}`;
}

export function buildPagePayload(data, page) {
  return {
    ...data,

    slug:
      page.pageKey === PAGE_KEYS.HOME
        ? page.slug
        : data.slug,
  };
}
