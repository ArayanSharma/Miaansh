import { useCallback } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { PageHeader } from "@/shared/components/PageHeader";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";

import { ROUTES } from "@/shared/constants/routes.constants";

import { useFetch } from "@/shared/hooks/useFetch";
import { useNotification } from "@/shared/components/notifications/useNotification";

import { ServiceForm } from "../components/ServiceForm";
import { serviceApi } from "../api/serviceApi";

export default function EditServicePage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const notification = useNotification();

  const fetchService = useCallback(
    (signal) => serviceApi.getById(id, signal),
    [id]
  );

  const {
    data: service,
    loading,
    error,
    refetch,
  } = useFetch(fetchService);

  const handleUpdate = async (payload) => {
    await serviceApi.update(id, payload);

    notification.success("Service updated successfully");

    navigate(ROUTES.SERVICES);
  };

  if (loading) {
    return <LoadingState message="Loading service..." />;
  }

  if (error || !service) {
    return (
      <ErrorState
        message={error || "Service not found"}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Service"
        description={`Manage ${service.title}`}
      />

      <ServiceForm
        key={id}
        service={service}
        onSubmit={handleUpdate}
        onCancel={() => navigate(ROUTES.SERVICES)}
      />
    </div>
  );
}
