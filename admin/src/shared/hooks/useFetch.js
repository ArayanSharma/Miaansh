import { useCallback, useEffect, useMemo, useState } from "react";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

export function useFetch(fetcher, { enabled = true } = {}) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);
  const request = useMemo(() => ({ fetcher, enabled, revision }), [fetcher, enabled, revision]);

  const refetch = useCallback(() => {
    setRevision((previous) => previous + 1);
  }, []);

  useEffect(() => {
    if (!request.enabled) return;

    const controller = new AbortController();

    async function execute() {
      try {
        const data = await request.fetcher(controller.signal);
        if (!controller.signal.aborted) setResult({ request, data, error: "" });
      } catch (error) {
        if (controller.signal.aborted) return;
        setResult((previous) => ({
          request,
          data: previous?.request.fetcher === request.fetcher ? previous.data : null,
          error: getErrorMessage(error),
        }));
      }
    }

    execute();
    return () => controller.abort();
  }, [request]);

  const current = enabled && result?.request.fetcher === fetcher ? result : null;
  const loading = enabled && current?.request !== request;

  function updateData(update) {
    setResult(previous => previous?.request === request
      ? { ...previous, data: update(previous.data) }
      : previous);
  }

  return {
    // A refresh can keep the open form mounted, but a different record must load its own data.
    data: current?.data ?? null,
    loading,
    error: loading ? "" : current?.error ?? "",
    refetch,
    updateData,
  };
}
