import { escapeCsvValue, escapeRegex } from "../../common/utils/textEscaping.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { Page } from "../pages/page.model.js";
import { Section } from "../sections/section.model.js";
import { Newsletter } from "./newsletter.model.js";

export async function subscribe({ email, source, website }) {
  if (website) return;
  const page = await Page.findOne({ pageKey: "blogs", status: "published" }).select("_id").lean();
  const section = page && await Section.findOne({
    page: page._id, sectionKey: "newsletter", isVisible: true,
  }).select("content.privacyText").lean();
  const privacyText = section?.content?.privacyText?.trim();
  if (!privacyText) throw new ApiError(503, "Newsletter sign-up is unavailable");

  const now = new Date();
  try {
    // Never reset an opt-out or disclose an existing subscription.
    await Newsletter.create({
      email, source, privacyText, consentAccepted: true, consentAcceptedAt: now, subscribedAt: now,
    });
  } catch (error) {
    if (error.code !== 11000) throw error;
  }
}

function filterBy({ search, status }) {
  const filter = {};
  if (status) filter.status = status;
  if (search) filter.email = { $regex: escapeRegex(search.toLowerCase()) };
  return filter;
}

const fields = "email source status subscribedAt unsubscribedAt consentAcceptedAt";
const order = { subscribedAt: -1, _id: -1 };

export async function list(query) {
  const filter = filterBy(query);
  const { page, limit } = query;
  const [items, total] = await Promise.all([
    Newsletter.find(filter).select(fields).sort(order).skip((page - 1) * limit).limit(limit).lean(),
    Newsletter.countDocuments(filter),
  ]);
  return { items, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } };
}

export async function exportCsv(query) {
  const rows = await Newsletter.find(filterBy(query)).select(fields).sort(order).limit(5001).lean();
  if (rows.length > 5000) throw new ApiError(400, "Narrow your filters to 5000 records or fewer");
  return [
    ["Email", "Status", "Source", "Subscribed", "Consent recorded", "Unsubscribed"],
    ...rows.map(row => [row.email, row.status, row.source, row.subscribedAt.toISOString(),
      row.consentAcceptedAt.toISOString(), row.unsubscribedAt?.toISOString()]),
  ].map(row => row.map(escapeCsvValue).join(",")).join("\r\n");
}

export async function unsubscribe(id) {
  await Newsletter.updateOne({ _id: id, status: "subscribed" }, {
    $set: { status: "unsubscribed", unsubscribedAt: new Date() },
  });
}
