import { Card, CardContent } from "@/components/ui/card";

import { formatFileSize } from "@/shared/utils/formatFileSize";

import { MediaActions } from "./MediaActions";

export function MediaCard({
  item,
  onPreview,
  onEdit,
  onReplace,
}) {
  return (
    <Card className="gap-0 overflow-hidden p-0">
      <button
        type="button"
        onClick={() => onPreview(item)}
        className="block aspect-video w-full overflow-hidden bg-slate-100"
      >
        <img
          src={item.url}
          alt={item.altText || item.title || item.originalName}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
      </button>

      <CardContent className="space-y-3 p-4">
        <div className="min-w-0 space-y-1">
          <p
            title={item.title || item.originalName}
            className="truncate text-sm font-semibold"
          >
            {item.title || item.originalName}
          </p>

          <p className="truncate text-xs text-muted-foreground">
            {item.originalName}
          </p>

          <p className="text-xs capitalize text-muted-foreground">
            {item.folder} · {formatFileSize(item.size)}
          </p>

          <p className="text-xs text-muted-foreground">
            {item.width} × {item.height} px
          </p>
        </div>

        <div className="border-t pt-2">
          <MediaActions
            item={item}
            onPreview={onPreview}
            onEdit={onEdit}
            onReplace={onReplace}
          />
        </div>
      </CardContent>
    </Card>
  );
}
