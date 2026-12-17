import axiosInstance from "@/api/axiosInstance";

export async function submitEnquiry(values, source = "home") {
  const response = await axiosInstance.post("/enquiries", { ...values, source });
  return response.data.data;
}
