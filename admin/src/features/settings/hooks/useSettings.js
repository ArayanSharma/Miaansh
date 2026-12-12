import { useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { settingsApi } from "../api/settingsApi";

export function useSettings() {
  const fetchSettings = useCallback(
    (signal) => settingsApi.getAll(signal),
    []
  );

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch(fetchSettings);

  return {
    settings: data,
    loading,
    error,
    refetch,
  };
}
