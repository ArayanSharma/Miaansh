import { useCallback } from "react";

import { useFetch } from "@/shared/hooks/useFetch";

import { serviceApi } from "@/features/services/api/serviceApi";

export function useFaqServices() {
  const fetchServices = useCallback(async (signal) => {
    const items = [];
    let page = 1;

    while (true) {
      const result = await serviceApi.getAll(
        {
          page,
          limit: 100,
        },
        signal
      );

      items.push(...(result.items || []));

      if (!result.pagination?.hasNextPage) {
        break;
      }

      page += 1;
    }

    return items;
  }, []);

  const { data, loading, error, refetch } = useFetch(
    fetchServices
  );

  return {
    services: data || [],
    loading,
    error,
    refetch,
  };
}
