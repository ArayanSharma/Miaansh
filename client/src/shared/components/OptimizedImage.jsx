export default function OptimizedImage({
  media, mobile, sizes, priority = false, alt, className, onError, onLoad,
}) {
  if (!media?.url) return null;
  return (
    <picture className="contents">
      {mobile?.url && (
        <source
          media="(max-width: 639px)"
          srcSet={mobile.url}
          sizes={sizes}
        />
      )}
      <img
        onError={onError}
        onLoad={onLoad}
        src={media.url}
        width={media.width || undefined}
        height={media.height || undefined}
        alt={alt ?? media.altText ?? ""}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
