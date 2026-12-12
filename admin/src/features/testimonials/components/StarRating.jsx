import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  value = null,
  onChange,
  readOnly = false,
  disabled = false,
  className,
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <div
        className="flex items-center gap-1"
        role="group"
        aria-label="Customer rating"
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const selected = star <= (value || 0);

          const icon = (
            <Star
              className={cn(
                "size-5 transition-colors",
                selected
                  ? "fill-amber-400 text-amber-500"
                  : "text-slate-300"
              )}
            />
          );

          if (readOnly) {
            return <span key={star}>{icon}</span>;
          }

          return (
            <button
              key={star}
              type="button"
              disabled={disabled}
              aria-label={`Rate ${star} out of 5`}
              aria-pressed={value === star}
              onClick={() => onChange?.(star)}
              className="rounded p-1 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              {icon}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground">
          {value
            ? `${value} out of 5`
            : "No rating provided"}
        </span>

        {!readOnly && value !== null && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => onChange?.(null)}
            className="text-xs text-red-600 hover:underline"
          >
            Clear rating
          </button>
        )}
      </div>
    </div>
  );
}
