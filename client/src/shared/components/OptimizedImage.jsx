function cloudinarySources(url, width) {
  if (!url.startsWith("https://res.cloudinary.com/") || !/\/image\/upload\/v\d+\//.test(url)) return undefined;
  const sizes = [320, 480, 768, 1024, 1440, 1920].filter((size) => !width || size < width);
  if (width && width <= 1920) sizes.push(width);
  return sizes.map((size) => `${url.replace("/image/upload/", `/image/upload/c_limit,w_${size}/`)} ${size}w`).join(", ");
}

export default function OptimizedImage({
  media, mobile, sizes, priority = false, alt, className, onError, onLoad,
}) {
  if (!media?.url) return null;
  const srcSet = cloudinarySources(media.url, media.width);
  return (
    <picture className="contents">
      {mobile?.url && (
        <source
          media="(max-width: 639px)"
          srcSet={cloudinarySources(mobile.url, mobile.width) || mobile.url}
          sizes={sizes}
        />
      )}
      <img
        onError={onError}
        onLoad={onLoad}
        src={media.url}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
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
