import { DataTable } from "@/shared/components/DataTable";

import { formatFileSize } from "@/shared/utils/formatFileSize";

import { formatDate } from "@/shared/utils/formatDate";

import { MediaActions } from "./MediaActions";

export function MediaTable({
  media,
  onPreview,
  onEdit,
  onReplace,
}) {
  const columns = [
    {
      key: "image",
      header: "Image",

      render: (item) => (
        <button
          type="button"
          aria-label={`Preview ${item.originalName}`}
          onClick={() => onPreview(item)}
        >
          <img
            src={item.url}
            alt={item.altText || item.originalName}
            loading="lazy"
            className="size-14 rounded-md object-cover"
          />
        </button>
      ),
    },

    {
      key: "title",
      header: "Name",

      render: (item) => (
        <div className="max-w-56">
          <p className="truncate font-medium">
            {item.title || item.originalName}
          </p>

          <p className="truncate text-xs text-muted-foreground">
            {item.originalName}
          </p>
        </div>
      ),
    },

    {
      key: "folder",
      header: "Folder",
      className: "capitalize",
    },

    {
      key: "size",
      header: "Size",
      render: (item) => formatFileSize(item.size),
    },

    {
      key: "dimensions",
      header: "Dimensions",
      render: (item) => `${item.width} × ${item.height}`,
    },

    {
      key: "createdAt",
      header: "Uploaded",
      render: (item) => formatDate(item.createdAt),
    },

    {
      key: "actions",
      header: "Actions",

      render: (item) => (
        <MediaActions
          item={item}
          onPreview={onPreview}
          onEdit={onEdit}
          onReplace={onReplace}
        />
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={media.items}
      loading={media.loading}
      error={media.error}
      onRetry={media.refetch}
      emptyTitle="No images found"
    />
  );
}
