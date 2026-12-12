import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "center",
  theme = "light",
  as: Heading = "h2",
  className,
  id,
}) {
  if (!eyebrow && !heading && !description) {
    return null;
  }

  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "mb-8 space-y-4 md:mb-12",
        isCentered ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "section-eyebrow",
            isDark && "text-white/80"
          )}
        >
          {eyebrow}
        </p>
      )}

      {heading && (
        <Heading
          id={id}
          className={cn(
            "heading-section",
            isDark && "text-white"
          )}
        >
          {heading}
        </Heading>
      )}

      {description && (
        <p
          className={cn(
            "section-description",
            isCentered && "mx-auto",
            isDark && "text-white/80"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
