import { useEffect, useState } from "react";

import { LoaderCircle, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";

import { useAuth } from "@/features/auth/hooks/useAuth";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

export function LogoutDialog({ open, onOpenChange }) {
  const { logout, isSubmitting } = useAuth();

  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      setError("");
    }
  }, [open]);

  const handleLogout = async () => {
    setError("");

    try {
      await logout();

      onOpenChange(false);
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  return (
    <AlertDialog
      open={open}
      onOpenChange={(value) => {
        if (!isSubmitting) {
          onOpenChange(value);
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-red-50">
            <LogOut className="size-6 text-red-600" />
          </div>

          <AlertDialogTitle>
            Logout from Admin?
          </AlertDialogTitle>

          <AlertDialogDescription>
            You will be signed out of your current session
            and redirected to the login page.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p
            role="alert"
            className="rounded-md bg-red-50 p-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="destructive"
            disabled={isSubmitting}
            onClick={handleLogout}
          >
            {isSubmitting && (
              <LoaderCircle className="size-4 animate-spin" />
            )}

            {isSubmitting ? "Logging out..." : "Logout"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
