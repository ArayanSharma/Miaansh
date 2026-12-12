import { cva } from "class-variance-authority";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const brandButtonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-brand-button font-medium",
    "transition-colors duration-200",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
  ],
  {
    variants: {
      appearance: {
        primary:
          "bg-brand-primary text-white hover:bg-brand-primary-hover",
        secondary:
          "bg-brand-secondary text-white hover:bg-brand-secondary-hover",
        accent:
          "bg-brand-accent text-white hover:bg-brand-accent-hover",
        outline:
          "border border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary hover:text-white",
        white:
          "bg-white text-brand-primary hover:bg-surface-light",
      },
      buttonSize: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      appearance: "primary",
      buttonSize: "md",
    },
  }
);

export function BrandButton({
  children,
  appearance = "primary",
  buttonSize = "md",
  showArrow = false,
  loading = false,
  disabled = false,
  className,
  type = "button",
  ...props
}) {
  return (
    <Button
      {...props}
      type={type}
      variant="ghost"
      disabled={disabled || loading}
      aria-busy={loading}
      className={cn(
        brandButtonVariants({
          appearance,
          buttonSize,
        }),
        className
      )}
    >
      {loading && (
        <LoaderCircle
          className="size-4 animate-spin"
          aria-hidden="true"
        />
      )}

      {children}

      {showArrow && !loading && (
        <ArrowUpRight
          className="size-4"
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
