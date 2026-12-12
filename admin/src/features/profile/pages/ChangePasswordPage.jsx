import {
  Link,
  useNavigate,
} from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from
  "@/shared/components/PageHeader";

import { ROUTES } from
  "@/shared/constants/routes.constants";

import { useAuth } from
  "@/features/auth/hooks/useAuth";

import { useNotification } from
  "@/shared/components/notifications/useNotification";

import { ChangePasswordForm } from
  "../components/ChangePasswordForm";

export default function ChangePasswordPage() {
  const navigate = useNavigate();

  const { changePassword } = useAuth();

  const notification = useNotification();

  const handleChangePassword = async (values) => {
    await changePassword(values);

    notification.success(
      "Password changed successfully",
      "Please sign in using your new password."
    );

    navigate(ROUTES.LOGIN, {
      replace: true,
    });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">

      <Button variant="ghost" asChild>

        <Link to={ROUTES.PROFILE}>

          <ArrowLeft className="size-4" />

          Back to Profile

        </Link>

      </Button>

      <PageHeader
        title="Account Security"
        description="Manage your administrator password."
      />

      <ChangePasswordForm
        onSubmit={handleChangePassword}
      />

    </div>
  );
}
