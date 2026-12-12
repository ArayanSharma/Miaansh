import { useCallback } from "react";
import { useFetch } from "@/shared/hooks/useFetch";

import { enquiryApi } from "../api/enquiryApi";

export function useEnquiryDetails(id) {
  const fetchEnquiry = useCallback(
    (signal) => enquiryApi.getById(id, signal),
    [id]
  );

  const { data, loading, error, refetch } = useFetch(
    fetchEnquiry,
    { enabled: Boolean(id) }
  );

  return {
    enquiry: data,
    loading,
    error,
    refetch,
  };
}
