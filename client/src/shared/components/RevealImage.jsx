import OptimizedImage from "./OptimizedImage";
import { useImageReveal } from "@/shared/hooks/useImageReveal";

export default function RevealImage({ frameClassName, className, ...imageProps }) {
  const { frameRef, revealed } = useImageReveal();

  if (!imageProps.media?.url) return null;

  return (
    <div ref={frameRef} className={`overflow-hidden ${frameClassName || ""}`} data-image-revealed={revealed || undefined}>
      <OptimizedImage {...imageProps} className={className} />
    </div>
  );
}
