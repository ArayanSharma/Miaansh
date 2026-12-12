import { useState, useCallback } from "react";

export function usePagination(initialLimit = 20) {
  const [page, setPage] = useState(1);

  const [limit, setLimit] = useState(initialLimit);

  const changePage = useCallback((value) => {
    if (Number.isInteger(value) && value >= 1) {
      setPage(value);
    }
  }, []);

  const changeLimit = useCallback((value) => {
    if (![10, 20, 50, 100].includes(value)) {
      return;
    }

    setLimit(value);
    setPage(1);
  }, []);

  const resetPage = useCallback(() => {
    setPage(1);
  }, []);

  return {
    page,
    limit,
    changePage,
    changeLimit,
    resetPage,
  };
}
