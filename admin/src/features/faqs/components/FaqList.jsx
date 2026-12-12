import { CircleHelp } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

import { EmptyState } from "@/shared/components/EmptyState";

import { ErrorState } from "@/shared/components/ErrorState";

import { FaqCard } from "./FaqCard";

export function FaqList({
  items = [],
  loading,
  error,
  onRetry,
  onCreate,
  disabled,
  onEdit,
  onDelete,
  onStatusChange,
  onFeaturedChange,
}) {
  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-lg border p-4"
          >
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-8 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (!items.length) {
    return (
      <EmptyState
        icon={CircleHelp}
        title="No FAQs found"
        description="Add a new FAQ or change the current filters."
        actionLabel="Add FAQ"
        onAction={onCreate}
      />
    );
  }

  return (
    <div className="space-y-4">
      {items.map((faq) => (
        <FaqCard
          key={faq._id}
          faq={faq}
          disabled={disabled}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onFeaturedChange={onFeaturedChange}
        />
      ))}
    </div>
  );
}
