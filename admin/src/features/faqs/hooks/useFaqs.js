import { useState, useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { usePagination } from "@/shared/hooks/usePagination";

import { faqApi } from "../api/faqApi";

export function useFaqs() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [scope, setScope] = useState("all");
  const [service, setService] = useState("all");
  const [featured, setFeatured] = useState("all");

  const debouncedSearch = useDebounce(search);

  const {
    page,
    limit,
    changePage,
    changeLimit,
    resetPage,
  } = usePagination();

  const fetchFaqs = useCallback(
    (signal) =>
      faqApi.getAll(
        {
          page,
          limit,
          search: debouncedSearch,
          status,
          scope,

          service:
            scope === "service" ? service : undefined,

          isFeatured: featured,
        },
        signal
      ),

    [
      page,
      limit,
      debouncedSearch,
      status,
      scope,
      service,
      featured,
    ]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchFaqs);

  return {
    items: data?.items || [],
    pagination: data?.pagination,

    loading,
    error,
    refetch,

    search,
    status,
    scope,
    service,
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

    changeScope: (value) => {
      setScope(value);
      setService("all");
      resetPage();
    },

    changeService: (value) => {
      setService(value);
      resetPage();
    },

    changeFeatured: (value) => {
      setFeatured(value);
      resetPage();
    },
  };
}
