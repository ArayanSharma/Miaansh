import {
  Pencil,
  Trash2,
  Eye,
  ImageOff,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import {
  getBannerDisplayStatus,
  getBannerPlacementLabel,
} from "../utils/banner.utils";

const STATUS_STYLES = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-slate-100 text-slate-600",
  scheduled: "bg-blue-100 text-blue-700",
  expired: "bg-amber-100 text-amber-700",
};

export function BannerCard({
  banner,
  disabled,
  onEdit,
  onDelete,
  onPreview,
  onStatusChange,
}) {
  const displayStatus = getBannerDisplayStatus(banner);

  return (
    <article className="overflow-hidden rounded-xl border bg-white">
      <div className="relative aspect-[16/7] bg-slate-100">
        {banner.desktopImage?.url ? (
          <img
            src={banner.desktopImage.url}
            alt={
              banner.desktopImage.altText || banner.name
            }
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <ImageOff className="size-8 text-slate-400" />
          </div>
        )}

        <Badge
          className={`absolute right-3 top-3 capitalize ${
            STATUS_STYLES[displayStatus]
          }`}
        >
          {displayStatus}
        </Badge>
      </div>

      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <h3 className="font-semibold">{banner.name}</h3>

          <p className="text-sm text-muted-foreground">
            {getBannerPlacementLabel(banner.placement)}
            {" · "}
            Order {banner.order}
          </p>

          <p className="line-clamp-2 text-sm">
            {banner.heading}
          </p>
        </div>

        <div className="flex items-center justify-between border-t pt-3">
          <div className="flex items-center gap-2">
            <Switch
              checked={banner.status === "active"}
              disabled={disabled}
              aria-label={`Activate ${banner.name}`}
              onCheckedChange={(checked) =>
                onStatusChange(
                  banner,
                  checked ? "active" : "inactive"
                )
              }
            />

            <span className="text-xs text-muted-foreground">
              Enabled
            </span>
          </div>

          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Preview banner"
              disabled={disabled}
              onClick={() => onPreview(banner)}
            >
              <Eye className="size-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Edit banner"
              disabled={disabled}
              onClick={() => onEdit(banner._id)}
            >
              <Pencil className="size-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Delete banner"
              disabled={disabled}
              onClick={() => onDelete(banner)}
            >
              <Trash2 className="size-4 text-red-600" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
