import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { testimonialApi } from "../api/testimonialApi";

export function useTestimonials() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [featured, setFeatured] = useState("all");

  const debouncedSearch = useDebounce(search);

  const {
    page,
    limit,
    changePage,
    changeLimit,
    resetPage,
  } = usePagination();

  const fetchTestimonials = useCallback(
    (signal) =>
      testimonialApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch,
          status,
          isFeatured: featured,
        },
        signal
      ),

    [page, limit, debouncedSearch, status, featured]
  );

  const { data, loading, error, refetch } = useFetch(
    fetchTestimonials
  );

  return {
    items: data?.items || [],
    pagination: data?.pagination,

    loading,
    error,
    refetch,

    search,
    status,
    featured,

    changePage,
    changeLimit,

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
