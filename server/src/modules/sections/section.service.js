import { Blog } from "../blogs/blog.model.js";
import { getRecommendedBlogs } from "../blogs/blog.service.js";
import { Section } from "./section.model.js";
import { Page } from "../pages/page.model.js";
import { Media } from "../media/media.model.js";
import { PAGE_STATUS } from "../pages/page.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { validateMediaReferences } from "../media/media.reference.js";
import {
  validateSectionContent,
  mergeSectionContent,
  extractMediaRefs,
  resolveContentMedia,
} from "./section.utils.js";

export const getSectionsByPage = async (pageId, query = {}) => {
  const page = await Page.findById(pageId).select("title pageKey slug status").lean();
  if (!page) throw new ApiError(404, "Page not found");

  const filter = { page: pageId };
  if (query.type) filter.type = query.type;
  if (query.isVisible !== undefined) filter.isVisible = query.isVisible;

  const sections = await Section.find(filter)
    .populate("mediaRefs", "url altText width height format")
    .sort({ order: 1, _id: 1 })
    .lean();

  return { page, sections };
};

export const getSectionById = async (id) => {
  const section = await Section.findById(id)
    .populate("page", "title pageKey slug status")
    .populate("mediaRefs", "url altText width height format")
    .lean();
  if (!section) throw new ApiError(404, "Section not found");
  if (section.sectionKey === "recommended-blogs") {
    section.selectedArticles = await Blog.find({ _id: { $in: section.content.articleIds ?? [] } })
      .select("title status").lean();
  }
  return section;
};

export const updateSection = async (id, data, adminId) => {
  const existingSection = await Section.findById(id).lean();
  if (!existingSection) throw new ApiError(404, "Section not found");

  const updateFields = {};
  if (data.name !== undefined) updateFields.name = data.name;
  if (data.order !== undefined) updateFields.order = data.order;
  if (data.isVisible !== undefined) updateFields.isVisible = data.isVisible;

  if (data.content !== undefined) {
    const mergedContent = mergeSectionContent(existingSection.content, data.content);
    const validatedContent = validateSectionContent(existingSection.type, mergedContent);
    const ids = validatedContent.articleIds;
    if (ids?.length && await Blog.countDocuments({ _id: { $in: ids } }) !== ids.length) {
      throw new ApiError(400, "Choose existing articles for recommendations");
    }
    const mediaRefs = extractMediaRefs(validatedContent);
    await validateMediaReferences(mediaRefs);
    updateFields.content = validatedContent;
    updateFields.mediaRefs = mediaRefs;
  }

  updateFields.updatedBy = adminId;

  const updatedSection = await Section.findOneAndUpdate(
    { _id: id, updatedAt: existingSection.updatedAt },
    { $set: updateFields },
    { new: true, runValidators: true }
  )
    .populate("mediaRefs", "url altText width height format")
    .lean();

  if (!updatedSection) throw new ApiError(409, "Section was modified. Refresh and try again.");
  return updatedSection;
};

export const updateSectionVisibility = async (id, isVisible, adminId) => {
  return updateSection(id, { isVisible }, adminId);
};

export const reorderSections = async (pageId, sections, adminId) => {
  const pageExists = await Page.exists({ _id: pageId });
  if (!pageExists) throw new ApiError(404, "Page not found");

  const existingSections = await Section.find({ page: pageId }).select("_id").lean();
  const existingIds = new Set(existingSections.map((section) => section._id.toString()));

  if (sections.length !== existingIds.size || sections.some((section) => !existingIds.has(section.id))) {
    throw new ApiError(400, "Provide all section IDs belonging to this page");
  }

  await Section.bulkWrite(sections.map((section) => ({
    updateOne: {
      filter: { _id: section.id, page: pageId },
      update: { $set: { order: section.order, updatedBy: adminId } },
    },
  })), { ordered: true });

  return getSectionsByPage(pageId);
};

export const getVisibleSectionsByPageId = async (pageId) => {
  const sections = await Section.find({ page: pageId, isVisible: true })
    .select("sectionKey type content mediaRefs order")
    .sort({ order: 1, _id: 1 })
    .lean();

  const mediaIds = [...new Set(sections.flatMap((section) => section.mediaRefs.map(String)))];
  const media = await Media.find({ _id: { $in: mediaIds } })
    .select("url altText width height format")
    .lean();
  const mediaMap = new Map(media.map((item) => [item._id.toString(), item]));

  for (const section of sections) {
    if (section.type !== "blogs") continue;
    const { articleIds, ...content } = section.content;
    if (section.sectionKey === "recommended-blogs") {
      content.articles = await getRecommendedBlogs(articleIds);
    }
    section.content = content;
  }

  return sections.map((section) => ({
    _id: section._id,
    sectionKey: section.sectionKey,
    type: section.type,
    order: section.order,
    content: resolveContentMedia(section.content, mediaMap),
  }));
};

export const getPublicSections = async (slug) => {
  const page = await Page.findOne({ slug, status: PAGE_STATUS.PUBLISHED })
    .select("_id pageKey title slug")
    .lean();
  if (!page) throw new ApiError(404, "Page not found");

  const sections = await getVisibleSectionsByPageId(page._id);
  return { page, sections };
};
