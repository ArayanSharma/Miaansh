import { Page } from "./page.model.js";
import { DEFAULT_PAGES, PAGE_STATUS, PAGE_KEYS } from "./page.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { validateMediaReferences } from "../media/media.reference.js";
import { getVisibleSectionsByPageId } from "../sections/section.service.js";

const mediaFields = "url altText width height format";

const populatePageMedia = (query) => {
  return query
    .populate("banner.image", mediaFields)
    .populate("banner.secondaryImage", mediaFields)
    .populate("banner.mobileImage", mediaFields)
    .populate("seo.ogImage", mediaFields);
};

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const getAllPages = async ({ page, limit, search, status }) => {
  const filter = {};

  if (status) filter.status = status;

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [{ title: regex }, { slug: regex }, { pageKey: regex }];
  }

  const skip = (page - 1) * limit;

  const [pages, total] = await Promise.all([
    populatePageMedia(Page.find(filter))
      .sort({ order: 1, _id: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Page.countDocuments(filter),
  ]);

  return {
    items: pages,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  };
};

export const getPageById = async (id) => {
  const page = await populatePageMedia(Page.findById(id)).lean();
  if (!page) throw new ApiError(404, "Page not found");
  return page;
};

export const updatePage = async (id, data, adminId) => {
  const existingPage = await Page.findById(id);
  if (!existingPage) throw new ApiError(404, "Page not found");

  if (data.slug !== undefined) {
    if (["navigation", "privacy-policy", "terms-and-conditions", "design-preview"].includes(data.slug)) {
      throw new ApiError(400, "This slug is reserved");
    }

    const fixed = [PAGE_KEYS.HOME, PAGE_KEYS.BLOGS, PAGE_KEYS.CONTACT, PAGE_KEYS.REQUEST_CHARTER];
    const route = DEFAULT_PAGES.find(page => page.pageKey === existingPage.pageKey);
    if (fixed.includes(existingPage.pageKey) && data.slug !== route.slug) {
      throw new ApiError(400, "This page uses a fixed public route");
    }
    if (DEFAULT_PAGES.some(page => page.slug === data.slug && page.pageKey !== existingPage.pageKey)) {
      throw new ApiError(400, "This route belongs to another page");
    }

    const duplicatePage = await Page.findOne({ slug: data.slug, _id: { $ne: id } });
    if (duplicatePage) throw new ApiError(409, "Page slug already exists");
  }

  await validateMediaReferences([
    data.banner?.image,
    data.banner?.secondaryImage,
    data.banner?.mobileImage,
    data.seo?.ogImage,
  ]);

  const { banner, seo, ...pageFields } = data;
  const updateFields = { ...pageFields };

  if (banner) {
    for (const [key, value] of Object.entries(banner)) {
      updateFields[`banner.${key}`] = value;
    }
  }

  if (seo) {
    for (const [key, value] of Object.entries(seo)) {
      updateFields[`seo.${key}`] = value;
    }
  }

  if (!Object.keys(updateFields).length) {
    throw new ApiError(400, "No update fields provided");
  }

  updateFields.updatedBy = adminId;

  const updatedPage = await populatePageMedia(
    Page.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true, runValidators: true }
    )
  ).lean();

  if (!updatedPage) throw new ApiError(404, "Page not found");
  return updatedPage;
};

export const updatePageStatus = async (id, status, adminId) => {
  const page = await Page.findById(id);
  if (!page) throw new ApiError(404, "Page not found");

  if (page.status === status) return getPageById(id);

  const updatedPage = await populatePageMedia(
    Page.findByIdAndUpdate(
      id,
      {
        $set: {
          status,
          updatedBy: adminId,
          publishedAt: status === PAGE_STATUS.PUBLISHED ? new Date() : null,
        },
      },
      { new: true, runValidators: true }
    )
  ).lean();

  if (!updatedPage) throw new ApiError(404, "Page not found");
  return updatedPage;
};

export const getPublishedPage = async (slug) => {
  const page = await populatePageMedia(
    Page.findOne({ slug, status: PAGE_STATUS.PUBLISHED }).select(
      "pageKey title slug description banner seo publishedAt updatedAt"
    )
  ).lean();

  if (!page) throw new ApiError(404, "Page not found");
  if (!page.banner?.isVisible) delete page.banner;

  const sections = await getVisibleSectionsByPageId(page._id);
  return { ...page, sections };
};

export const getNavigationPages = async (includeHidden = false) => {
  const pages = await Page.find({
    status: PAGE_STATUS.PUBLISHED,
    ...(!includeHidden && { showInNavigation: true }),
  })
    .select("pageKey title slug order showInNavigation")
    .sort({ order: 1, _id: 1 })
    .lean();

  return pages.map((page) => ({
    ...page,
    path: page.pageKey === PAGE_KEYS.HOME ? "/" : `/${page.slug}`,
  }));
};
