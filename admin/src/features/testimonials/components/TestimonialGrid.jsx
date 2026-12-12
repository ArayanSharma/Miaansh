import { MessageSquareQuote } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

import { EmptyState } from "@/shared/components/EmptyState";

import { ErrorState } from "@/shared/components/ErrorState";

import { TestimonialCard } from "./TestimonialCard";

export function TestimonialGrid({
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
      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-xl border p-5"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-full" />

              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>

            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-20 w-full" />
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
        icon={MessageSquareQuote}
        title="No testimonials found"
        description="Add a testimonial or change the current filters."
        actionLabel="Add Testimonial"
        onAction={onCreate}
      />
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
      {items.map((testimonial) => (
        <TestimonialCard
          key={testimonial._id}
          testimonial={testimonial}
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
