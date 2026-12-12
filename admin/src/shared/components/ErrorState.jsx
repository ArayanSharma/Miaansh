import { AlertCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ErrorState({
  title = "Something went wrong",
  message = "Unable to load data.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-lg border bg-white p-6 text-center"
    >
      <div className="flex size-14 items-center justify-center rounded-full bg-red-50">
        <AlertCircle className="size-7 text-red-600" />
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold">{title}</h3>

        <p className="max-w-md text-sm text-muted-foreground">
          {message}
        </p>
      </div>

      {onRetry && (
        <Button
          type="button"
          variant="outline"
          onClick={onRetry}
        >
          <RefreshCw className="size-4" />
          Try Again
        </Button>
      )}
    </div>
  );
}
