import axiosInstance from "@/api/axiosInstance";
import { downloadBlob } from "@/shared/utils/downloadBlob";

const url = "/admin/newsletters";

export async function listSubscribers(query, signal) {
  const { data } = await axiosInstance.get(url, { params: query, signal });
  return data.data;
}

export async function exportSubscribers({ status, search }) {
  const { data } = await axiosInstance.get(url + "/export", {
    params: { status, search }, responseType: "blob",
  });
  downloadBlob(data, "newsletter.csv");
}

export function unsubscribe(id) {
  return axiosInstance.patch(url + "/" + id + "/status", { status: "unsubscribed" });
}
