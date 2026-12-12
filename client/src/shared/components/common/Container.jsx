import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  as: Component = "div",
  ...props
}) {
  return (
    <Component
      className={cn("site-container", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
