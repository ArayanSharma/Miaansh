import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { serviceApi } from "../api/serviceApi";

export function useServices() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [featured, setFeatured] = useState("all");

  const debouncedSearch = useDebounce(search, 400);

  const pagination = usePagination();

  const { page, limit, resetPage } = pagination;

  const fetchServices = useCallback(
    (signal) =>
      serviceApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch.trim(),
          status,
          isFeatured: featured,
        },
        signal
      ),
    [page, limit, debouncedSearch, status, featured]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchServices);

  return {
    items: data?.items || [],
    pagination: data?.pagination || {
      page,
      limit,
      total: 0,
      totalPages: 0,
    },

    search,
    status,
    featured,
    loading,
    error,
    refetch,

    changePage: pagination.changePage,
    changeLimit: pagination.changeLimit,

    changeSearch: (value) => {
      setSearch(value);
      resetPage();
    },

    changeStatus: (value) => {
      setStatus(value);
      resetPage();
    },

    changeFeatured: (value) => {
      setFeatured(value);
      resetPage();
    },
  };
}
