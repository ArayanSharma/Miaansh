import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { galleryApi } from "../api/galleryApi";

export function useGallery() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [featured, setFeatured] = useState("all");

  const debouncedSearch = useDebounce(search);

  const pagination = usePagination(20);

  const { page, limit, resetPage } = pagination;

  const fetchGallery = useCallback(
    (signal) =>
      galleryApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch.trim(),
          category,
          status,
          isFeatured: featured,
        },
        signal
      ),
    [
      page,
      limit,
      debouncedSearch,
      category,
      status,
      featured,
    ]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchGallery);

  return {
    items: data?.items || [],
    pagination: data?.pagination || {
      page,
      limit,
      total: 0,
      totalPages: 0,
    },

    loading,
    error,
    refetch,

    search,
    category,
    status,
    featured,

    changePage: pagination.changePage,
    changeLimit: pagination.changeLimit,

    changeSearch: (value) => {
      setSearch(value);
      resetPage();
    },

    changeCategory: (value) => {
      setCategory(value);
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
