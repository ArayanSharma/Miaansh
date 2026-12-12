import { useCallback } from "react";
import { useFetch } from "@/shared/hooks/useFetch";

import { enquiryApi } from "../api/enquiryApi";

export function useEnquiryStats() {
  const fetchStats = useCallback(
    (signal) => enquiryApi.getStats(signal),
    []
  );

  const { data, loading, error, refetch } =
    useFetch(fetchStats);

  return {
    stats: data,
    loading,
    error,
    refetch,
  };
}
