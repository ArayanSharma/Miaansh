import { LoaderCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState({
  message = "Loading...",
  variant = "spinner",
  rows = 5,
}) {
  if (variant === "table") {
    return (
      <div
        role="status"
        aria-label={message}
        className="space-y-3 rounded-lg border bg-white p-4"
      >
        <Skeleton className="h-10 w-full" />

        {Array.from({ length: rows }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div
      role="status"
      className="flex min-h-48 flex-col items-center justify-center gap-3"
    >
      <LoaderCircle className="size-7 animate-spin text-teal-700" />

      <p className="text-sm text-muted-foreground">
        {message}
      </p>
    </div>
  );
}
