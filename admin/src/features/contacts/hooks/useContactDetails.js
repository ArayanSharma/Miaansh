import { useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { contactApi } from "../api/contactApi";

export function useContactDetails(id) {
  const fetchContact = useCallback(
    (signal) => contactApi.getById(id, signal),
    [id]
  );

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch(fetchContact, {
    enabled: Boolean(id),
  });

  return {
    contact: data,
    loading,
    error,
    refetch,
  };
}
