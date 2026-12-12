import { Pencil, Trash2, Star, ImageOff } from "lucide-react";

import { Button } from "@/components/ui/button";

import { DataTable } from "@/shared/components/DataTable";
import { StatusBadge } from "@/shared/components/StatusBadge";

import { formatDate } from "@/shared/utils/formatDate";

export function BlogTable({
  blogs,
  disabled,
  onEdit,
  onDelete,
  onStatusChange,
  onFeaturedChange,
}) {
  const columns = [
    {
      key: "title",
      header: "Article",

      render: (blog) => {
        const image = blog.thumbnail || blog.featuredImage;

        return (
          <div className="flex items-center gap-3">
            {image?.url ? (
              <img
                src={image.url}
                alt={image.altText || blog.title}
                loading="lazy"
                className="size-14 rounded-md object-cover"
              />
            ) : (
              <div className="flex size-14 items-center justify-center rounded-md bg-muted">
                <ImageOff className="size-5" />
              </div>
            )}

            <div className="max-w-[280px]">
              <p className="truncate font-medium">
                {blog.title}
              </p>

              <p className="text-xs text-muted-foreground">
                {blog.author?.name || "No author"}
              </p>
            </div>
          </div>
        );
      },
    },

    {
      key: "category",
      header: "Category",
      render: (blog) => blog.category?.name || "—",
    },

    {
      key: "status",
      header: "Status",
      render: (blog) => (
        <StatusBadge status={blog.status} />
      ),
    },

    {
      key: "readingTime",
      header: "Read Time",
      render: (blog) => `${blog.readingTime || 0} min`,
    },

    {
      key: "featured",
      header: "Featured",

      render: (blog) => (
        <Button
          variant="ghost"
          size="icon"
          disabled={disabled}
          aria-label="Toggle featured blog"
          aria-pressed={blog.isFeatured}
          onClick={() =>
            onFeaturedChange(blog, !blog.isFeatured)
          }
        >
          <Star
            className={`size-4 ${
              blog.isFeatured
                ? "fill-amber-400 text-amber-500"
                : "text-slate-400"
            }`}
          />
        </Button>
      ),
    },

    {
      key: "updatedAt",
      header: "Updated",
      render: (blog) => formatDate(blog.updatedAt),
    },

    {
      key: "actions",
      header: "Actions",

      render: (blog) => (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() =>
              onStatusChange(
                blog,
                blog.status === "published"
                  ? "draft"
                  : "published"
              )
            }
          >
            {blog.status === "published"
              ? "Unpublish"
              : "Publish"}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label="Edit blog"
            onClick={() => onEdit(blog)}
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            disabled={disabled || blog.status === "published"}
            aria-label="Delete blog"
            onClick={() => onDelete(blog)}
          >
            <Trash2 className="size-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={blogs.items}
      loading={blogs.loading}
      error={blogs.error}
      onRetry={blogs.refetch}
      emptyTitle="No blogs found"
    />
  );
}
