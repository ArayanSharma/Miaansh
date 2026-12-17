import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";
import * as service from "./newsletter.service.js";

export const subscribe = asyncHandler(async (req, res) => {
  await service.subscribe(req.validated.body);
  res.status(202).json(new ApiResponse(202, null, "Request received"));
});

export const list = asyncHandler(async (req, res) => {
  res.json(new ApiResponse(200, await service.list(req.validated.query)));
});

export const exportCsv = asyncHandler(async (req, res) => {
  const csv = await service.exportCsv(req.validated.query);
  res.attachment("newsletter.csv").type("text/csv").send("\uFEFF" + csv);
});

export const unsubscribe = asyncHandler(async (req, res) => {
  await service.unsubscribe(req.validated.params.id);
  res.sendStatus(204);
});
