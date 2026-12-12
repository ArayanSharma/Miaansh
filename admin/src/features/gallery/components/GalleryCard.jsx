import {
  Eye,
  Pencil,
  Trash2,
  Star,
  ImageOff,
  MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";

import { StatusBadge } from "@/shared/components/StatusBadge";

export function GalleryCard({
  item,
  disabled,
  onPreview,
  onEdit,
  onDelete,
  onStatusChange,
  onFeaturedChange,
}) {
  return (
    <Card className="gap-0 overflow-hidden p-0">
      <div className="relative aspect-[4/3] bg-slate-100">
        {item.image?.url ? (
          <img
            src={item.image.url}
            alt={item.altText || item.title}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <ImageOff className="size-10 text-slate-400" />
          </div>
        )}

        <div className="absolute right-3 top-3">
          <Button
            size="icon"
            variant="secondary"
            disabled={disabled}
            aria-label={`Toggle featured ${item.title}`}
            aria-pressed={item.isFeatured}
            onClick={() =>
              onFeaturedChange(item, !item.isFeatured)
            }
          >
            <Star
              className={`size-4 ${
                item.isFeatured
                  ? "fill-amber-400 text-amber-500"
                  : "text-slate-500"
              }`}
            />
          </Button>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="truncate font-semibold">
            {item.title}
          </h3>

          <p className="text-sm text-muted-foreground">
            {item.category?.name || "Category unavailable"}
          </p>
        </div>

        {item.location && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" />
            {item.location}
          </p>
        )}

        <div className="flex items-center justify-between">
          <StatusBadge status={item.status} />

          <Switch
            checked={item.status === "active"}
            disabled={disabled}
            aria-label={`Change visibility of ${item.title}`}
            onCheckedChange={(checked) =>
              onStatusChange(
                item,
                checked ? "active" : "inactive"
              )
            }
          />
        </div>

        <p className="text-xs text-muted-foreground">
          Display order: {item.order}
        </p>

        <div className="flex justify-between border-t pt-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Preview image"
            onClick={() => onPreview(item)}
          >
            <Eye className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Edit image"
            disabled={disabled}
            onClick={() => onEdit(item)}
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Delete gallery record"
            disabled={disabled || item.status === "active"}
            onClick={() => onDelete(item)}
          >
            <Trash2 className="size-4 text-red-600" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
