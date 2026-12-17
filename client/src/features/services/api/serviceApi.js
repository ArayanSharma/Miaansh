import { getPublicData } from "@/api/axiosInstance";

export const getServices = (params, signal) => getPublicData("/services", { signal, params });

export const getService = (signal, slug) => getPublicData(`/services/${encodeURIComponent(slug)}`, { signal });

export async function getServiceOptions(signal) {
  const services = [];
  let page = 1;
  let response;
  do {
    response = await getServices({ page, limit: 100, sort: "order" }, signal);
    services.push(...response.items);
    page += 1;
  } while (response.pagination.hasNextPage);
  return services;
}
