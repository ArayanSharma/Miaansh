import { Images } from "lucide-react";

import { LoadingState } from "@/shared/components/LoadingState";

import { ErrorState } from "@/shared/components/ErrorState";

import { EmptyState } from "@/shared/components/EmptyState";

import { BannerCard } from "./BannerCard";

export function BannerList({
  banners,
  disabled,
  onEdit,
  onDelete,
  onPreview,
  onStatusChange,
}) {
  if (banners.loading) {
    return <LoadingState message="Loading banners..." />;
  }

  if (banners.error) {
    return (
      <ErrorState
        message={banners.error}
        onRetry={banners.refetch}
      />
    );
  }

  if (!banners.items.length) {
    return (
      <EmptyState
        icon={Images}
        title="No banners found"
        description="Create a banner or change your filters."
      />
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {banners.items.map((banner) => (
        <BannerCard
          key={banner._id}
          banner={banner}
          disabled={disabled}
          onEdit={onEdit}
          onDelete={onDelete}
          onPreview={onPreview}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
