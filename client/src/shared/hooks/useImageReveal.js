import { useEffect, useRef, useState } from "react";

export function useImageReveal() {
  const frameRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRevealed(true);
      observer.disconnect();
    }, { threshold: 0.18 });

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return { frameRef, revealed };
}
