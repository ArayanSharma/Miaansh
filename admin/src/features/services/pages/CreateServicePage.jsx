import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/shared/components/PageHeader";
import { ROUTES } from "@/shared/constants/routes.constants";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { ServiceForm } from "../components/ServiceForm";
import { serviceApi } from "../api/serviceApi";

export default function CreateServicePage() {
  const navigate = useNavigate();
  const notification = useNotification();

  const handleCreate = async (payload) => {
    await serviceApi.create(payload);

    notification.success("Service created successfully");

    navigate(ROUTES.SERVICES);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Service"
        description="Create a new aviation service and configure its content."
      />

      <ServiceForm
        onSubmit={handleCreate}
        onCancel={() => navigate(ROUTES.SERVICES)}
      />
    </div>
  );
}
