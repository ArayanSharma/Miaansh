import { useCallback, useEffect, useMemo, useState } from "react";

export function usePublicResource(load, key = "") {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);
  const request = useMemo(() => ({ load, key, revision }), [load, key, revision]);
  const current = result?.request === request ? result : null;

  const retry = useCallback(() => {
    setRevision((previous) => previous + 1);
  }, []);

  useEffect(() => {
    if (!request.load) return;
    const controller = new AbortController();

    async function execute() {
      try {
        const data = await request.load(controller.signal, request.key);
        if (!controller.signal.aborted) setResult({ request, data });
      } catch (error) {
        if (!controller.signal.aborted) setResult({ request, error });
      }
    }

    execute();
    return () => controller.abort();
  }, [request]);

  return {
    data: current?.data,
    error: current?.error,
    loading: Boolean(load && !current),
    retry,
  };
}
