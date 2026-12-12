import { useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";

import { pageApi } from "../api/pageApi";

export function usePageDetails(id) {
  const fetchPage = useCallback(
    (signal) => pageApi.getById(id, signal),
    [id]
  );

  const { data, loading, error, refetch } = useFetch(
    fetchPage,
    {
      enabled: Boolean(id),
    }
  );

  return {
    page: data,
    loading,
    error,
    refetch,
  };
}
