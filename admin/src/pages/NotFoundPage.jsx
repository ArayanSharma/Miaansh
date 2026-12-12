import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/shared/constants/routes.constants";

import { useAuth } from "@/features/auth/hooks/useAuth";

export default function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md space-y-5 text-center">
        <h1 className="text-8xl font-bold tracking-tight text-teal-700">
          404
        </h1>

        <h2 className="text-2xl font-semibold">
          Page not found
        </h2>

        <p className="text-sm text-muted-foreground">
          The page you are looking for does not exist or may
          have been moved.
        </p>

        <Button asChild>
          <Link
            to={
              isAuthenticated
                ? ROUTES.DASHBOARD
                : ROUTES.LOGIN
            }
          >
            <ArrowLeft className="size-4" />

            {isAuthenticated
              ? "Back to Dashboard"
              : "Back to Login"}
          </Link>
        </Button>
      </div>
    </main>
  );
}
