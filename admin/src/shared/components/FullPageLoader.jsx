import { LoaderCircle } from "lucide-react";

export function FullPageLoader({ message = "Loading..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50"
    >
      <div className="flex size-16 items-center justify-center rounded-2xl border bg-white shadow-sm">
        <LoaderCircle className="size-8 animate-spin text-teal-700" />
      </div>

      <div className="space-y-1 text-center">
        <p className="font-medium text-slate-900">
          Miaansh Aviation
        </p>

        <p className="text-sm text-muted-foreground">
          {message}
        </p>
      </div>
    </div>
  );
}
