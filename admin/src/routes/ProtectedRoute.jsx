import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useAuth } from "@/features/auth/hooks/useAuth";

import { AUTH_STATUS } from "@/features/auth/constants/auth.constants";

import { ROUTES } from "@/shared/constants/routes.constants";

import { FullPageLoader } from "@/shared/components/FullPageLoader";

import { SessionError } from "@/shared/components/SessionError";

export default function ProtectedRoute() {
  const {
    status,
    isAuthenticated,
    isLoading,
    sessionMessage,
    restoreSession,
  } = useAuth();

  const location = useLocation();

  if (isLoading) {
    return (
      <FullPageLoader message="Verifying your session..." />
    );
  }

  if (status === AUTH_STATUS.ERROR) {
    return (
      <SessionError
        message={sessionMessage}
        onRetry={restoreSession}
      />
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}
