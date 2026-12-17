import axiosInstance from "@/api/axiosInstance";

export async function submitEnquiry(values, source = "home", submissionId) {
  const response = await axiosInstance.post("/enquiries", { ...values, source, submissionId });
  return response.data.data;
}
