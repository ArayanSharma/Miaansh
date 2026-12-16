import { useState } from "react";
import { ImageOff } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";

export default function BlogImage({ article, className, sizes, large = false }) {
  const [failed, setFailed] = useState([]);
  const sources = large ? [article.featuredImage, article.thumbnail] : [article.thumbnail, article.featuredImage];
  const image = sources.find((media) => media?.url && !failed.includes(media.url));

  return (
    <div className={`grid place-items-center overflow-hidden bg-slate-100 text-slate-500 ${className}`}>
      {image ? (
        <OptimizedImage
          key={image.url}
          media={image}
          alt={image.altText || article.title}
          sizes={sizes}
          onError={() => setFailed((previous) => [...previous, image.url])}
          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
        />
      ) : <ImageOff aria-label="Image unavailable" />}
    </div>
  );
}
