import { useEffect, useRef, useState } from "react";
import { getGallery } from "../api/galleryApi";
import { galleryKey, useGallery } from "./useGallery";

export function useGalleryPages(category, featuredOnly) {
  const first = useGallery({ category, featuredOnly, page: 1 });
  const [extra, setExtra] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [failed, setFailed] = useState(false);
  const pending = useRef(null);
  const data = extra ?? first.data;

  useEffect(() => () => pending.current?.abort(), []);

  async function loadMore() {
    if (pending.current || !data?.pagination.hasNextPage) return;
    const controller = new AbortController();
    pending.current = controller;
    setLoadingMore(true);
    setFailed(false);
    try {
      const key = galleryKey({ category, featuredOnly, page: data.pagination.page + 1 });
      const next = await getGallery(controller.signal, key);
      if (controller.signal.aborted) return;
      const unique = new Map(data.items.map((item) => [item._id, item]));
      for (const item of next.items) unique.set(item._id, item);
      setExtra({ items: [...unique.values()], pagination: next.pagination });
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setLoadingMore(false);
    }
  }

  return { ...first, data, loadMore, loadingMore, failed };
}
