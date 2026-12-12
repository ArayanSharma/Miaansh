import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { enquiryApi } from "../api/enquiryApi";

import { ENQUIRY_DEFAULT_FILTERS } from "../constants/enquiry.constants";

export function useEnquiries() {
  const [filters, setFilters] = useState({
    ...ENQUIRY_DEFAULT_FILTERS,
  });

  const debouncedSearch = useDebounce(filters.search);

  const {
    page,
    limit,
    changePage,
    changeLimit,
    resetPage,
  } = usePagination();

  const {
    status,
    service,
    source,
    isRead,
    isArchived,
    fromDate,
    toDate,
    sort,
  } = filters;

  const fetchEnquiries = useCallback(
    (signal) =>
      enquiryApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch,
          status,
          service,
          source,
          isRead,
          isArchived,
          fromDate,
          toDate,
          sort,
        },
        signal
      ),

    [
      page,
      limit,
      debouncedSearch,
      status,
      service,
      source,
      isRead,
      isArchived,
      fromDate,
      toDate,
      sort,
    ]
  );

  const { data, loading, error, refetch } = useFetch(
    fetchEnquiries
  );

  const changeFilter = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));

    resetPage();
  };

  const resetFilters = () => {
    setFilters({ ...ENQUIRY_DEFAULT_FILTERS });
    resetPage();
  };

  return {
    items: data?.items || [],
    pagination: data?.pagination,

    filters,
    loading,
    error,
    refetch,

    changeFilter,
    resetFilters,
    changePage,
    changeLimit,

    exportFilters: {
      ...filters,
      search: debouncedSearch,
    },
  };
}
