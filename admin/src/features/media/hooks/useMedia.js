import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { mediaApi } from "../api/mediaApi";

export function useMedia({
  initialFolder = "all",
  enabled = true,
} = {}) {
  const [search, setSearch] = useState("");
  const [folder, setFolder] = useState(initialFolder);
  const [sort, setSort] = useState("newest");

  const {
    page,
    limit,
    changePage,
    changeLimit,
    resetPage,
  } = usePagination(20);

  const debouncedSearch = useDebounce(search, 400);

  const fetchMedia = useCallback(
    (signal) =>
      mediaApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch.trim(),
          sort,
          ...(folder !== "all" && { folder }),
        },
        signal
      ),
    [page, limit, debouncedSearch, sort, folder]
  );

  const { data, loading, error, refetch } = useFetch(
    fetchMedia,
    { enabled }
  );

  const changeSearch = (value) => {
    setSearch(value);
    resetPage();
  };

  const changeFolder = (value) => {
    setFolder(value);
    resetPage();
  };

  const changeSort = (value) => {
    setSort(value);
    resetPage();
  };

  return {
    items: data?.items || [],
    pagination: data?.pagination || null,

    loading,
    error,
    refetch,

    search,
    folder,
    sort,

    changeSearch,
    changeFolder,
    changeSort,

    changePage,
    changeLimit,
  };
}
