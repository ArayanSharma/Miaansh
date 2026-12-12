import { cn } from "@/lib/utils";
import { Container } from "./Container";

const backgrounds = {
  white: "bg-white",
  light: "bg-surface-light",
  dark: "bg-surface-dark text-white",
  transparent: "bg-transparent",
};

const spacingVariants = {
  default: "site-section",
  compact: "site-section-compact",
  none: "py-0",
};

export function Section({
  children,
  className,
  containerClassName,
  background = "white",
  spacing = "default",
  contained = true,
  ...props
}) {
  return (
    <section
      className={cn(
        backgrounds[background],
        spacingVariants[spacing],
        className
      )}
      {...props}
    >
      {contained ? (
        <Container className={containerClassName}>
          {children}
        </Container>
      ) : (
        children
      )}
    </section>
  );
}
