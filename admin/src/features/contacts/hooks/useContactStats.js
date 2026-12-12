import { useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { contactApi } from "../api/contactApi";

export function useContactStats() {
  const fetchStats = useCallback(
    (signal) => contactApi.getStats(signal),
    []
  );

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch(fetchStats);

  return {
    stats: data,
    loading,
    error,
    refetch,
  };
}
