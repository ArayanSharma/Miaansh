import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { pageApi } from "../api/pageApi";

export function usePages() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const debouncedSearch = useDebounce(search, 400);

  const {
    page,
    limit,
    changePage,
    changeLimit,
    resetPage,
  } = usePagination(20);

  const fetchPages = useCallback(
    (signal) =>
      pageApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch.trim(),
          ...(status !== "all" && { status }),
        },
        signal
      ),
    [page, limit, debouncedSearch, status]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchPages);

  const changeSearch = (value) => {
    setSearch(value);
    resetPage();
  };

  const changeStatus = (value) => {
    setStatus(value);
    resetPage();
  };

  return {
    items: data?.items || [],
    pagination: data?.pagination || null,

    loading,
    error,
    refetch,

    search,
    status,

    changeSearch,
    changeStatus,
    changePage,
    changeLimit,
  };
}
