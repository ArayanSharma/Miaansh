import { useState } from "react";
import { Maximize2 } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";

export default function GalleryCard({ item, onOpen, editorial, panorama }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const caption = panorama ? "bg-[#0c192b]" : editorial
    ? "bg-home-coral/85 [text-shadow:0_1px_3px_#700]"
    : "bg-[#a91c2a]/90";

  return (
    <button
      type="button"
      className="group relative block size-full overflow-hidden rounded-[20px] bg-home-teal text-left focus-visible:outline-2 focus-visible:outline-offset-2"
      aria-label={`Enlarge ${item.title}`}
      onClick={onOpen}
    >
      {!item.image?.url || failedUrl === item.image.url ? (
        <span className="block text-center text-white">Image unavailable</span>
      ) : (
        <OptimizedImage
          onError={() => setFailedUrl(item.image.url)}
          media={item.image}
          alt={item.altText || item.image.altText || item.title}
          sizes={panorama ? "94vw" : "(min-width: 1024px) 540px, (min-width: 640px) 50vw, 94vw"}
          className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
        />
      )}
      <span className={`absolute inset-x-3 bottom-3 flex min-h-9 items-center justify-between gap-2 rounded-full px-3 py-1.5 text-sm leading-tight text-white ${caption}`}>
        <span className="line-clamp-2 wrap-anywhere">{item.title}</span>
        <Maximize2 className="size-4 shrink-0" aria-hidden="true" />
      </span>
    </button>
  );
}
