import { useCallback, useMemo, useState, useRef } from "react";

import { useFetch } from "@/shared/hooks/useFetch";

import { sectionApi } from "../api/sectionApi";

import {
  sortSections,
  moveSection,
} from "../utils/section.utils";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

export function useSections(pageId) {
  const notification = useNotification();

  const [mutating, setMutating] = useState(false);

  const mutationLock = useRef(false);

  const fetchSections = useCallback(
    (signal) => sectionApi.getByPage(pageId, signal),
    [pageId]
  );

  const { data, loading, error, refetch } = useFetch(
    fetchSections,
    {
      enabled: Boolean(pageId),
    }
  );

  const sections = useMemo(() => sortSections(
    Array.isArray(data)
      ? data
      : data?.items || data?.sections || []
  ), [data]);

  const runMutation = async (operation) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setMutating(true);

    try {
      await operation();

      refetch();
    } catch (error) {
      notification.error(getErrorMessage(error));

      refetch();
    } finally {
      mutationLock.current = false;
      setMutating(false);
    }
  };

  const updateVisibility = (id, isVisible) =>
    runMutation(async () => {
      await sectionApi.updateVisibility(id, isVisible);

      notification.success(
        isVisible
          ? "Section is now visible"
          : "Section is now hidden"
      );
    });

  const reorder = (from, to) => {
    const reordered = moveSection(sections, from, to);

    if (reordered === sections) return;

    const payload = reordered.map((item, index) => ({
      id: item._id,
      order: (index + 1) * 10,
    }));

    return runMutation(async () => {
      await sectionApi.reorder(pageId, payload);

      notification.success("Section order updated");
    });
  };

  return {
    sections,
    loading,
    error,
    mutating,
    refetch,
    updateVisibility,
    reorder,
  };
}
