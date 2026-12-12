import axiosInstance from "@/api/axiosInstance";

export async function submitEnquiry(values) {
  const response = await axiosInstance.post("/enquiries", { ...values, source: "home" });
  return response.data.data;
}
