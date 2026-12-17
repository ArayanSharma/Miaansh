import { webOrigins } from "../config/env.js";
import { asyncHandler } from "../common/utils/asyncHandler.js";
import { sitemapEntries, sitemapXml } from "../common/utils/sitemap.js";
import { getIndexableBlogs } from "../modules/blogs/blog.service.js";
import { getIndexableServices } from "../modules/services/service.service.js";
import { Page } from "../modules/pages/page.model.js";
import { PAGE_KEYS, PAGE_STATUS } from "../modules/pages/page.constants.js";
import { Settings } from "../modules/settings/settings.model.js";
import { SETTINGS_KEY } from "../modules/settings/settings.constants.js";

export const checkSitemapVisibility = asyncHandler(async (req, res, next) => {
  const settings = await Settings.findOne({ key: SETTINGS_KEY }).select("seo.noIndex legal").lean();
  if (settings?.seo?.noIndex) {
    return res.type("application/xml").send(sitemapXml([], webOrigins.client));
  }
  res.locals.legal = settings?.legal;
  next();
});

export const sitemap = asyncHandler(async (req, res) => {
  const [pages, services, blogs] = await Promise.all([
    Page.find({
      status: PAGE_STATUS.PUBLISHED,
      pageKey: { $ne: PAGE_KEYS.REQUEST_CHARTER },
      "seo.noIndex": { $ne: true },
    }).select("slug pageKey updatedAt").sort({ order: 1 }).lean(),
    getIndexableServices(),
    getIndexableBlogs(),
  ]);
  const entries = [
    ...sitemapEntries(pages.map(page => page.pageKey === PAGE_KEYS.HOME ? { ...page, slug: "" } : page)),
    ...sitemapEntries(services, "/services/"),
    ...sitemapEntries(blogs, "/blogs/"),
  ];
  const { legal } = res.locals;
  if (legal?.privacyPolicy?.trim()) entries.push({ path: "/privacy-policy", updatedAt: legal.lastUpdatedAt });
  if (legal?.termsAndConditions?.trim()) entries.push({ path: "/terms-and-conditions", updatedAt: legal.lastUpdatedAt });
  res.type("application/xml").send(sitemapXml(entries, webOrigins.client));
});
