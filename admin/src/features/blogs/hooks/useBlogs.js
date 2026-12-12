import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { blogApi } from "../api/blogApi";

export function useBlogs() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [featured, setFeatured] = useState("all");

  const debouncedSearch = useDebounce(search);

  const pagination = usePagination();

  const { page, limit, resetPage } = pagination;

  const fetchBlogs = useCallback(
    (signal) =>
      blogApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch,
          status,
          category,
          isFeatured: featured,
        },
        signal
      ),

    [page, limit, debouncedSearch, status, category, featured]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchBlogs);

  return {
    items: data?.items || [],
    pagination: data?.pagination,
    loading,
    error,
    refetch,

    search,
    status,
    category,
    featured,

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

    changeCategory: (value) => {
      setCategory(value);
      resetPage();
    },

    changeFeatured: (value) => {
      setFeatured(value);
      resetPage();
    },
  };
}
