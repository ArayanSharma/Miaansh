import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { formatFileSize } from "@/shared/utils/formatFileSize";

import { formatDateTime } from "@/shared/utils/formatDate";

export function MediaPreviewDialog({
  item,
  open,
  onOpenChange,
}) {
  if (!item) return null;

  const details = [
    ["Filename", item.originalName],
    ["Title", item.title || "—"],
    ["Alt Text", item.altText || "—"],
    ["Folder", item.folder],
    ["Format", item.format],
    ["File Size", formatFileSize(item.size)],
    ["Dimensions", `${item.width} × ${item.height} px`],
    ["Uploaded", formatDateTime(item.createdAt)],
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Image Preview</DialogTitle>

          <DialogDescription>
            View image and media information.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex items-center justify-center rounded-lg bg-slate-100 p-3">
            <img
              src={item.url}
              alt={item.altText || item.originalName}
              className="max-h-[450px] w-full object-contain"
            />
          </div>

          <dl className="space-y-3">
            {details.map(([label, value]) => (
              <div key={label} className="border-b pb-2">
                <dt className="text-xs text-muted-foreground">
                  {label}
                </dt>

                <dd className="break-words text-sm font-medium">
                  {value}
                </dd>
              </div>
            ))}

            <div className="space-y-1">
              <dt className="text-xs text-muted-foreground">
                Image URL
              </dt>

              <dd className="break-all text-xs">
                {item.url}
              </dd>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-teal-700 underline"
              >
                Open original image
              </a>
            </div>
          </dl>
        </div>
      </DialogContent>
    </Dialog>
  );
}
