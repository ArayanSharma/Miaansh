import { BLOG_DEFAULT_VALUES } from "../constants/blog.constants";

export function getMediaId(value) {
  if (!value) return null;

  return typeof value === "string"
    ? value
    : value._id || null;
}

export function hydrateBlogContent(
  html = "",
  mediaItems = []
) {
  const document = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  const mediaMap = new Map(
    mediaItems
      .filter((media) => media?._id && media?.url)
      .map((media) => [media._id, media.url])
  );

  document.querySelectorAll("img").forEach((image) => {
    const id = image.getAttribute("data-media-id");
    const url = mediaMap.get(id);

    image.removeAttribute("src");
    image.removeAttribute("srcset");

    if (url) {
      try {
        const parsed = new URL(url);

        if (parsed.protocol === "https:") {
          image.setAttribute("src", url);
        }
      } catch {
        // Invalid media URL remains unresolved.
      }
    }
  });

  return document.body.innerHTML;
}

export function normalizeBlogValues(blog) {
  return {
    ...BLOG_DEFAULT_VALUES,

    title: blog?.title || "",
    slug: blog?.slug || "",
    excerpt: blog?.excerpt || "",
    content: hydrateBlogContent(
      blog?.content || "",
      blog?.contentImages || []
    ),

    featuredImage: getMediaId(blog?.featuredImage),
    thumbnail: getMediaId(blog?.thumbnail),

    category: getMediaId(blog?.category) || "",

    author: {
      name: blog?.author?.name || "Miaansh Aviation",
      designation: blog?.author?.designation || "",
      avatar: getMediaId(blog?.author?.avatar),
    },

    tags: blog?.tags || [],
    isFeatured: blog?.isFeatured ?? false,
    order: blog?.order ?? 0,

    seo: {
      metaTitle: blog?.seo?.metaTitle || "",
      metaDescription: blog?.seo?.metaDescription || "",
      keywords: blog?.seo?.keywords || [],
      ogImage: getMediaId(blog?.seo?.ogImage),
      noIndex: blog?.seo?.noIndex ?? false,
    },
  };
}

export function getPlainText(html = "") {
  const document = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  document
    .querySelectorAll("script, style")
    .forEach((node) => node.remove());

  return document.body.textContent?.trim() || "";
}

export function calculateReadingTime(html) {
  const text = getPlainText(html);

  if (!text) return 0;

  const words = text.split(/\s+/).length;

  return Math.max(1, Math.ceil(words / 200));
}

export function prepareBlogContent(html) {
  const document = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  const contentImages = new Set();

  document.querySelectorAll("img").forEach((image) => {
    const mediaId = image.getAttribute("data-media-id");

    if (!mediaId || !/^[a-fA-F0-9]{24}$/.test(mediaId)) {
      image.remove();
      return;
    }

    contentImages.add(mediaId);

    image.removeAttribute("src");
    image.removeAttribute("srcset");
  });

  return {
    content: document.body.innerHTML,
    contentImages: [...contentImages],
  };
}
