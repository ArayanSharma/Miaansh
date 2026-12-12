import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitButton({
  loading = false,
  disabled = false,
  loadingText = "Saving...",
  children = "Save Changes",
  ...props
}) {
  return (
    <Button
      {...props}
      type="submit"
      disabled={loading || disabled}
    >
      {loading && (
        <LoaderCircle className="size-4 animate-spin" />
      )}

      {loading ? loadingText : children}
    </Button>
  );
}
