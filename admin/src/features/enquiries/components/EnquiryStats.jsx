import {
  Inbox,
  Mail,
  CalendarDays,
  CircleCheck,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/shared/components/ErrorState";

export function EnquiryStats({
  stats,
  loading,
  error,
  onRetry,
}) {
  if (error) {
    return (
      <ErrorState
        title="Unable to load enquiry summary"
        message={error}
        onRetry={onRetry}
      />
    );
  }

  const items = [
    {
      label: "Total Enquiries",
      value: stats?.total ?? 0,
      icon: Inbox,
    },
    {
      label: "Unread",
      value: stats?.unread ?? 0,
      icon: Mail,
    },
    {
      label: "Today",
      value: stats?.today ?? 0,
      icon: CalendarDays,
    },
    {
      label: "Converted",
      value: stats?.byStatus?.converted ?? 0,
      icon: CircleCheck,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, icon: Icon }) => (
        <Card key={label}>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {label}
              </span>

              <Icon className="size-5 text-teal-700" />
            </div>

            {loading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <p className="text-3xl font-semibold">
                {value}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
