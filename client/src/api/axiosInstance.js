import axios from "axios";
import { APP_CONFIG } from "@/shared/constants/app.constants";

const axiosInstance = axios.create({
  baseURL: APP_CONFIG.API_BASE_URL,
  timeout: APP_CONFIG.API_TIMEOUT,
});

export async function getPublicData(path, { signal, params } = {}) {
  const response = await axiosInstance.get(path, { signal, params });
  return response.data.data;
}

export default axiosInstance;
