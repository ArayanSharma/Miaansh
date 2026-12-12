import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { contactApi } from "../api/contactApi";

import {
  CONTACT_DEFAULT_FILTERS,
} from "../constants/contact.constants";

export function useContacts() {
  const [filters, setFilters] = useState({
    ...CONTACT_DEFAULT_FILTERS,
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
    source,
    isRead,
    isArchived,
    fromDate,
    toDate,
    sort,
  } = filters;

  const fetchContacts = useCallback(
    (signal) =>
      contactApi.getAll({
        page,
        limit,
        search: debouncedSearch,
        status,
        source,
        isRead,
        isArchived,
        fromDate,
        toDate,
        sort,
      }, signal),

    [
      page,
      limit,
      debouncedSearch,
      status,
      source,
      isRead,
      isArchived,
      fromDate,
      toDate,
      sort,
    ]
  );

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch(fetchContacts);

  const changeFilter = (name, value) => {
    setFilters((previous) => {
      const next = {
        ...previous,
        [name]: value,
      };

      if (
        next.fromDate &&
        next.toDate &&
        next.fromDate > next.toDate
      ) {
        if (name === "fromDate") {
          next.toDate = "";
        }

        if (name === "toDate") {
          next.fromDate = "";
        }
      }

      return next;
    });

    resetPage();
  };

  const resetFilters = () => {
    setFilters({ ...CONTACT_DEFAULT_FILTERS });
    resetPage();
  };

  return {
    items: data?.items || [],
    pagination: data?.pagination,

    filters,
    loading,
    error,
    refetch,

    isSearchPending:
      filters.search !== debouncedSearch,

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
