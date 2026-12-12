import { useState, useCallback, useEffect } from "react";

import { useFetch } from "@/shared/hooks/useFetch";

import { bannerApi } from "../api/bannerApi";

export function useBanners() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  const [status, setStatus] = useState("all");

  const [placement, setPlacement] = useState("all");

  const [page, setPage] = useState(1);

  const [limit, setLimit] = useState(20);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchBanners = useCallback(
    (signal) =>
      bannerApi.getAll(
        {
          search: debouncedSearch,
          status,
          placement,
          page,
          limit,
        },
        signal
      ),

    [debouncedSearch, status, placement, page, limit]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchBanners);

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
    placement,

    loading,
    error,
    refetch,

    changeSearch: setSearch,

    changeStatus: (value) => {
      setStatus(value);
      setPage(1);
    },

    changePlacement: (value) => {
      setPlacement(value);
      setPage(1);
    },

    changePage: setPage,

    changeLimit: (value) => {
      setLimit(Number(value));
      setPage(1);
    },
  };
}
