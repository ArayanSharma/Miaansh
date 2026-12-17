import { useState } from "react";
import OptimizedImage from "./OptimizedImage";
import { useImageReveal } from "@/shared/hooks/useImageReveal";

export default function RevealImage({ frameClassName, className, ...imageProps }) {
  const [loadedUrl, setLoadedUrl] = useState(null);
  const { frameRef, revealed } = useImageReveal();

  if (!imageProps.media?.url) return null;

  return (
    <div ref={frameRef} className={`overflow-hidden ${frameClassName || ""}`} data-image-revealed={(revealed && loadedUrl === imageProps.media.url) || undefined}>
      <OptimizedImage {...imageProps} className={className} onLoad={() => setLoadedUrl(imageProps.media.url)} />
    </div>
  );
}
