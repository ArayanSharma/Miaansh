import { Testimonial } from "./testimonial.model.js";
import { TESTIMONIAL_STATUS } from "./testimonial.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { validateMediaReferences } from "../media/media.reference.js";

const MEDIA_FIELDS = "url altText width height format";

const populateMedia = (query) => query.populate("avatar", MEDIA_FIELDS).populate("coverImage", MEDIA_FIELDS);

const escapeRegex = (value = "") => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const getSort = (sort) => {
  const options = {
    order: { order: 1, _id: 1 },
    newest: { createdAt: -1, _id: -1 },
    oldest: { createdAt: 1, _id: 1 },
    rating: { rating: -1, order: 1, _id: 1 },
  };

  return options[sort] || options.order;
};

export const createTestimonial = async (data, adminId) => {
  await validateMediaReferences([data.avatar, data.coverImage]);

  const testimonial = await Testimonial.create({
    ...data,
    createdBy: adminId,
    updatedBy: adminId,
  });

  return getTestimonialById(testimonial._id);
};

export const getAllTestimonials = async (query) => {
  const { page, limit, search, status, isFeatured, rating, sort } = query;
  const filter = {};

  if (status) filter.status = status;
  if (isFeatured !== undefined) filter.isFeatured = isFeatured;
  if (rating !== undefined) filter.rating = rating;

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { name: regex },
      { designation: regex },
      { company: regex },
      { message: regex },
    ];
  }

  const [items, total] = await Promise.all([
    populateMedia(Testimonial.find(filter))
      .sort(getSort(sort))
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Testimonial.countDocuments(filter),
  ]);

  return {
    items,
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

export const getTestimonialById = async (id) => {
  const testimonial = await populateMedia(Testimonial.findById(id)).lean();

  if (!testimonial) {
    throw new ApiError(404, "Testimonial not found");
  }

  return testimonial;
};

export const updateTestimonial = async (id, data, adminId) => {
  const existing = await Testimonial.findById(id).lean();

  if (!existing) {
    throw new ApiError(404, "Testimonial not found");
  }

  await validateMediaReferences([data.avatar, data.coverImage]);

  const testimonial = await populateMedia(
    Testimonial.findOneAndUpdate(
      { _id: id, updatedAt: existing.updatedAt },
      { $set: { ...data, updatedBy: adminId } },
      { new: true, runValidators: true }
    )
  ).lean();

  if (!testimonial) {
    throw new ApiError(409, "Testimonial was modified. Refresh and try again.");
  }

  return testimonial;
};

export const updateTestimonialStatus = async (id, status, adminId) => {
  return updateTestimonial(id, { status }, adminId);
};

export const updateTestimonialFeatured = async (id, isFeatured, adminId) => {
  return updateTestimonial(id, { isFeatured }, adminId);
};

export const deleteTestimonial = async (id) => {
  const testimonial = await Testimonial.findById(id).lean();

  if (!testimonial) {
    throw new ApiError(404, "Testimonial not found");
  }

  if (testimonial.status === TESTIMONIAL_STATUS.ACTIVE) {
    throw new ApiError(409, "Deactivate testimonial before deleting it");
  }

  const deleted = await Testimonial.findOneAndDelete({
    _id: id,
    status: TESTIMONIAL_STATUS.INACTIVE,
    updatedAt: testimonial.updatedAt,
  });

  if (!deleted) {
    throw new ApiError(409, "Testimonial was modified. Refresh and try again.");
  }
};

export const getPublicTestimonials = async (query) => {
  const { limit = 6, featuredOnly = false } = query;

  const filter = {
    status: TESTIMONIAL_STATUS.ACTIVE,
  };

  if (featuredOnly) {
    filter.isFeatured = true;
  }

  return populateMedia(
    Testimonial.find(filter).select(`
      name
      designation
      company
      avatar
      coverImage
      message
      rating
      isFeatured
      order
    `)
  )
    .sort({ order: 1, _id: 1 })
    .limit(limit)
    .lean();
};
