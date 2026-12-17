import sanitizeHtml from "sanitize-html";

import { BLOG_LIMITS, RESERVED_BLOG_SLUGS } from "./blog.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { generateSlug } from "../../common/utils/generateSlug.js";

export const resolveBlogSlug = (title, slug) => {
  const value = slug || generateSlug(title);

  if (
    !value ||
    value.length > BLOG_LIMITS.MAX_SLUG ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
  ) {
    throw new ApiError(400, "Invalid blog slug");
  }

  if (RESERVED_BLOG_SLUGS.includes(value)) {
    throw new ApiError(400, "Reserved blog slug");
  }

  return value;
};

const filterLayout = (allowed) => (tagName, attributes) => ({
  tagName,
  attribs: allowed.includes(attributes["data-layout"]) ? attributes : {},
});

export const sanitizeBlogContent = (content = "") => {
  const clean = sanitizeHtml(content, {
    allowedTags: [
      "p", "br", "h2", "h3", "h4", "h5", "h6",
      "strong", "b", "em", "i", "u", "s", "blockquote",
      "ul", "ol", "li", "a", "img", "figure", "figcaption",
      "hr", "pre", "code", "table", "thead", "tbody", "tr", "th", "td",
    ],
    allowedAttributes: {
      ul: ["data-layout"],
      ol: ["data-layout"],
      a: ["href", "title", "target", "rel"],
      img: ["data-media-id", "alt", "title"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["https", "mailto", "tel"],
    allowedSchemesByTag: {
      a: ["https", "mailto", "tel"],
    },
    allowProtocolRelative: false,
    transformTags: {
      ul: filterLayout(["featureGrid", "imageCards"]),
      ol: filterLayout(["timeline"]),
      a: (tagName, attribs) => {
        const attributes = { ...attribs };

        if (attributes.target === "_blank") {
          attributes.rel = "noopener noreferrer";
        } else {
          delete attributes.target;
        }

        return { tagName, attribs: attributes };
      },
    },
  });

  if (clean.length > BLOG_LIMITS.MAX_CONTENT) {
    throw new ApiError(400, "Sanitized blog content is too large");
  }

  return clean;
};

export const getPlainText = (content = "") => {
  return sanitizeHtml(content.replace(/<[^>]*>/g, " "), {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
};

export const calculateReadingTime = (content = "") => {
  const text = getPlainText(content);

  if (!text) return 0;

  const words = text.split(/\s+/).length;

  return Math.max(
    1,
    Math.ceil(words / BLOG_LIMITS.WORDS_PER_MINUTE)
  );
};

export const extractContentMediaIds = (content = "") => {
  const ids = [];

  sanitizeHtml(content, {
    allowedTags: ["img"],
    allowedAttributes: {
      img: ["data-media-id"],
    },
    transformTags: {
      img: (tagName, attribs) => {
        const mediaId = attribs["data-media-id"];

        if (mediaId && /^[a-fA-F0-9]{24}$/.test(mediaId)) {
          ids.push(mediaId.toLowerCase());
        }

        return { tagName, attribs };
      },
    },
  });

  return [...new Set(ids)];
};

export const collectBlogMediaIds = (blog) => {
  const ids = [
    blog.featuredImage,
    blog.thumbnail,
    blog.author?.avatar,
    blog.seo?.ogImage,
    ...(blog.contentImages || []),
  ];

  return [...new Set(
    ids.filter(Boolean).map((id) => String(id).toLowerCase())
  )];
};

export const escapeRegex = (value = "") => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};
