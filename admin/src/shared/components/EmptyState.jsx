import { Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon = Inbox,
  title = "No records found",
  description = "There are no records to display.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-slate-100">
        <Icon className="size-8 text-slate-400" />
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold">{title}</h3>

        <p className="max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      {actionLabel && onAction && (
        <Button type="button" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
