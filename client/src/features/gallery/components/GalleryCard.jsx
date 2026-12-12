import { Maximize2 } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";

export default function GalleryCard({ item, onOpen }) {
  return (
    <button
      type="button"
      className="group relative block size-full overflow-hidden rounded-[20px] bg-home-teal text-left focus-visible:outline-white"
      aria-label={`Enlarge ${item.title}`}
      onClick={onOpen}
    >
      <OptimizedImage
        media={item.image}
        alt={item.altText || item.image.altText || item.title}
        sizes="(min-width: 1024px) 500px, (min-width: 640px) 50vw, 94vw"
        className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
      />
      <span className="absolute inset-x-3 bottom-3 flex min-h-9 items-center justify-between gap-2 rounded-full bg-[#a91c2a]/90 px-3 py-1.5 text-sm leading-tight text-white">
        <span>{item.title}</span>
        <Maximize2 className="size-4 shrink-0" aria-hidden="true" />
      </span>
    </button>
  );
}
