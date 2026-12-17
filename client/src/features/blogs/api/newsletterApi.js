import axiosInstance from "@/api/axiosInstance";

export function subscribe(values) {
  return axiosInstance.post("/newsletters/subscribe", values);
}
