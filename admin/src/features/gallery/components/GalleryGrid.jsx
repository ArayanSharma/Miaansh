import { Images } from "lucide-react";

import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";
import { EmptyState } from "@/shared/components/EmptyState";

import { GalleryCard } from "./GalleryCard";

export function GalleryGrid({
  gallery,
  onCreate,
  ...actions
}) {
  if (gallery.loading) {
    return <LoadingState message="Loading gallery..." />;
  }

  if (gallery.error) {
    return (
      <ErrorState
        message={gallery.error}
        onRetry={gallery.refetch}
      />
    );
  }

  if (!gallery.items.length) {
    return (
      <EmptyState
        icon={Images}
        title="No gallery images found"
        description="Add images or change your filters."
        actionLabel="Add Image"
        onAction={onCreate}
      />
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {gallery.items.map((item) => (
        <GalleryCard
          key={item._id}
          item={item}
          {...actions}
        />
      ))}
    </div>
  );
}
