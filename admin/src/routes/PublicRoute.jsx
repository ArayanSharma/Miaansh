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

function getRedirectPath(from) {
  const pathname = from?.pathname;

  if (
    typeof pathname !== "string" ||
    !pathname.startsWith("/") ||
    pathname.startsWith("//") ||
    pathname.includes("\\") ||
    [...pathname].some(char => char < " ") ||
    pathname === ROUTES.LOGIN ||
    pathname.startsWith(`${ROUTES.LOGIN}/`)
  ) {
    return ROUTES.DASHBOARD;
  }

  return {
    pathname,
    search: from.search || "",
    hash: from.hash || "",
  };
}

export default function PublicRoute() {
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
      <FullPageLoader message="Checking your session..." />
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

  if (isAuthenticated) {
    const redirectTo = getRedirectPath(
      location.state?.from
    );

    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
