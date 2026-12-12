import { useState, useRef } from "react";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";

import { TablePagination } from "@/shared/components/TablePagination";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { useBanners } from "../hooks/useBanners";

import { bannerApi } from "../api/bannerApi";

import { BannerFilters } from "../components/BannerFilters";

import { BannerList } from "../components/BannerList";

import { BannerFormDialog } from "../components/BannerFormDialog";

import { BannerDeleteDialog } from "../components/BannerDeleteDialog";

import { BannerPreview } from "../components/BannerPreview";

export default function BannersPage() {
  const banners = useBanners();

  const notification = useNotification();

  const [formDialog, setFormDialog] = useState(null);

  const [deleteBanner, setDeleteBanner] = useState(null);

  const [previewBanner, setPreviewBanner] = useState(null);

  const [mutating, setMutating] = useState(false);

  const mutationLock = useRef(false);

  const handleStatusChange = async (banner, status) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setMutating(true);

    try {
      await bannerApi.updateStatus(banner._id, status);

      notification.success(
        status === "active"
          ? "Banner activated successfully"
          : "Banner deactivated successfully"
      );

      banners.refetch();
    } catch (error) {
      notification.error(getErrorMessage(error));

      banners.refetch();
    } finally {
      mutationLock.current = false;
      setMutating(false);
    }
  };

  const handleDeleteSuccess = () => {
    if (
      banners.items.length === 1 &&
      banners.pagination.page > 1
    ) {
      banners.changePage(banners.pagination.page - 1);
    } else {
      banners.refetch();
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Banners Management"
        description="Manage homepage sliders and promotional banners."
      >
        <Button onClick={() => setFormDialog({ id: null })}>
          <Plus className="size-4" />
          Add Banner
        </Button>
      </PageHeader>

      <BannerFilters banners={banners} />

      <BannerList
        banners={banners}
        disabled={mutating || banners.loading}
        onEdit={(id) => setFormDialog({ id })}
        onDelete={setDeleteBanner}
        onPreview={setPreviewBanner}
        onStatusChange={handleStatusChange}
      />

      {!banners.error && (
        <TablePagination
          pagination={banners.pagination}
          onPageChange={banners.changePage}
          onLimitChange={banners.changeLimit}
          disabled={banners.loading || mutating}
        />
      )}

      {formDialog && (
        <BannerFormDialog
          key={formDialog.id || "create"}
          bannerId={formDialog.id}
          onClose={() => setFormDialog(null)}
          onSuccess={banners.refetch}
        />
      )}

      {deleteBanner && (
        <BannerDeleteDialog
          key={deleteBanner._id}
          banner={deleteBanner}
          onClose={() => setDeleteBanner(null)}
          onSuccess={handleDeleteSuccess}
        />
      )}

      {previewBanner && (
        <BannerPreview
          banner={previewBanner}
          onClose={() => setPreviewBanner(null)}
        />
      )}
    </div>
  );
}
