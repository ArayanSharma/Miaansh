import { Images } from "lucide-react";

import { MediaCard } from "./MediaCard";

import { LoadingState } from "@/shared/components/LoadingState";

import { ErrorState } from "@/shared/components/ErrorState";

import { EmptyState } from "@/shared/components/EmptyState";

export function MediaGrid({
  media,
  onPreview,
  onEdit,
  onReplace,
}) {
  if (media.loading) {
    return <LoadingState message="Loading images..." />;
  }

  if (media.error) {
    return (
      <ErrorState
        message={media.error}
        onRetry={media.refetch}
      />
    );
  }

  if (!media.items.length) {
    return (
      <EmptyState
        icon={Images}
        title="No images found"
        description="Upload images or change your search filters."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {media.items.map((item) => (
        <MediaCard
          key={item._id}
          item={item}
          onPreview={onPreview}
          onEdit={onEdit}
          onReplace={onReplace}
        />
      ))}
    </div>
  );
}
