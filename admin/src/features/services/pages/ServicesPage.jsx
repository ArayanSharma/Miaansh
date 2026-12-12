import { useState, useRef } from "react";

import { useNavigate, generatePath } from "react-router-dom";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";
import { TablePagination } from "@/shared/components/TablePagination";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";

import { ROUTES } from "@/shared/constants/routes.constants";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { getValidationErrors } from "@/shared/utils/getValidationErrors";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { useServices } from "../hooks/useServices";
import { serviceApi } from "../api/serviceApi";

import { ServiceFilters } from "../components/ServiceFilters";
import { ServiceTable } from "../components/ServiceTable";

export default function ServicesPage() {
  const navigate = useNavigate();
  const notification = useNotification();

  const services = useServices();

  const [action, setAction] = useState(null);
  const [mutating, setMutating] = useState(false);
  const [actionError, setActionError] = useState("");

  const mutationLock = useRef(false);

  const openAction = (value) => {
    setActionError("");
    setAction(value);
  };

  const closeAction = () => {
    if (!mutationLock.current) {
      setAction(null);
      setActionError("");
    }
  };

  const handleFeatured = async (service, isFeatured) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setMutating(true);

    try {
      await serviceApi.updateFeatured(
        service._id,
        isFeatured
      );

      notification.success("Featured status updated");

      services.refetch();
    } catch (error) {
      notification.error(getErrorMessage(error));
    } finally {
      mutationLock.current = false;
      setMutating(false);
    }
  };

  const handleConfirm = async () => {
    if (!action || mutationLock.current) return;

    mutationLock.current = true;

    setMutating(true);
    setActionError("");

    try {
      if (action.type === "delete") {
        await serviceApi.remove(action.service._id);

        notification.success(
          "Service deleted successfully"
        );
      } else {
        await serviceApi.updateStatus(
          action.service._id,
          action.status
        );

        notification.success(
          action.status === "published"
            ? "Service published successfully"
            : "Service unpublished successfully"
        );
      }

      setAction(null);

      if (
        services.items.length === 1 &&
        services.pagination.page > 1
      ) {
        services.changePage(services.pagination.page - 1);
      } else {
        services.refetch();
      }
    } catch (error) {
      const details = getValidationErrors(error).map(({ message }) => message);
      setActionError(details.length ? [...new Set(details)].join("\n") : getErrorMessage(error));
    } finally {
      mutationLock.current = false;
      setMutating(false);
    }
  };

  const isDelete = action?.type === "delete";

  const actionLabel = isDelete
    ? "Delete"
    : action?.status === "published"
      ? "Publish"
      : "Unpublish";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Services Management"
        description="Manage aviation services and their detail pages."
      >
        <Button
          onClick={() => navigate(ROUTES.SERVICE_CREATE)}
        >
          <Plus className="size-4" />
          Add Service
        </Button>
      </PageHeader>

      <ServiceFilters services={services} />

      <ServiceTable
        services={services}
        disabled={mutating || services.loading}
        onEdit={(id) =>
          navigate(
            generatePath(ROUTES.SERVICE_EDIT, { id })
          )
        }
        onDelete={(service) =>
          openAction({
            type: "delete",
            service,
          })
        }
        onFeaturedChange={handleFeatured}
        onStatusChange={(service, status) =>
          openAction({
            type: "status",
            service,
            status,
          })
        }
      />

      {!services.error && (
        <TablePagination
          pagination={services.pagination}
          onPageChange={services.changePage}
          onLimitChange={services.changeLimit}
          disabled={services.loading || mutating}
        />
      )}

      <ConfirmDialog
        open={Boolean(action)}
        onOpenChange={(open) => {
          if (!open) closeAction();
        }}
        title={`${actionLabel} Service?`}
        description={
          isDelete
            ? `Delete "${action?.service.title}" permanently? Associated media files will be retained.`
            : `${actionLabel} "${action?.service.title}" on the public website?`
        }
        confirmLabel={actionLabel}
        variant={isDelete ? "destructive" : "default"}
        loading={mutating}
        error={actionError}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
