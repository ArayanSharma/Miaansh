import {
  Eye,
  Pencil,
  Copy,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { useNotification } from "@/shared/components/notifications/useNotification";

export function MediaActions({
  item,
  onPreview,
  onEdit,
  onReplace,
}) {
  const notification = useNotification();

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(item.url);

      notification.success("Image URL copied");
    } catch {
      notification.error("Unable to copy image URL");
    }
  };

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        title="Preview"
        aria-label="Preview image"
        onClick={() => onPreview(item)}
      >
        <Eye className="size-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        title="Edit metadata"
        aria-label="Edit image metadata"
        onClick={() => onEdit(item)}
      >
        <Pencil className="size-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        title="Copy URL"
        aria-label="Copy image URL"
        onClick={copyUrl}
      >
        <Copy className="size-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        title="Replace image"
        aria-label="Replace image"
        onClick={() => onReplace(item)}
      >
        <RefreshCw className="size-4" />
      </Button>
    </div>
  );
}
