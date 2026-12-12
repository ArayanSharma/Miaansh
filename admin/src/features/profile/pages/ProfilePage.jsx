import { Link } from "react-router-dom";

import {
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { PageHeader } from
  "@/shared/components/PageHeader";

import { LoadingState } from
  "@/shared/components/LoadingState";

import { ROUTES } from
  "@/shared/constants/routes.constants";

import { useAuth } from
  "@/features/auth/hooks/useAuth";

import { useNotification } from
  "@/shared/components/notifications/useNotification";

import { ProfileSummary } from
  "../components/ProfileSummary";

import { ProfileForm } from
  "../components/ProfileForm";

export default function ProfilePage() {
  const { admin, updateProfile } = useAuth();

  const notification = useNotification();

  const handleUpdateProfile = async (values) => {
    const updatedAdmin = await updateProfile(values);

    notification.success(
      "Profile updated successfully"
    );

    return updatedAdmin;
  };

  if (!admin) {
    return (
      <LoadingState message="Loading profile..." />
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      <PageHeader
        title="My Profile"
        description="Manage your account information and security."
      />

      <ProfileSummary admin={admin} />

      <ProfileForm
        key={admin._id}
        admin={admin}
        onSave={handleUpdateProfile}
      />

      <Card>

        <CardContent>

          <Link
            to={ROUTES.CHANGE_PASSWORD}
            className="flex items-center gap-4 rounded-md"
          >

            <div className="rounded-lg bg-teal-50 p-3">
              <ShieldCheck className="size-6 text-teal-700" />
            </div>

            <div className="flex-1 space-y-1">

              <h3 className="font-semibold">
                Account Security
              </h3>

              <p className="text-sm text-muted-foreground">
                Change your account password.
              </p>

            </div>

            <ChevronRight className="size-5" />

          </Link>

        </CardContent>

      </Card>

    </div>
  );
}
