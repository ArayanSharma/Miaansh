import { useState, useCallback, useRef } from "react";

import { useNavigate, generatePath } from "react-router-dom";

import { Plus, FolderOpen } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";
import { TablePagination } from "@/shared/components/TablePagination";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { ErrorState } from "@/shared/components/ErrorState";

import { useFetch } from "@/shared/hooks/useFetch";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { ROUTES } from "@/shared/constants/routes.constants";

import { useBlogs } from "../hooks/useBlogs";
import { BlogTable } from "../components/BlogTable";
import { BlogFilters } from "../components/BlogFilters";

import { blogApi } from "../api/blogApi";
import { blogCategoryApi } from "../categories/api/categoryApi";

export default function BlogsPage() {
  const navigate = useNavigate();
  const notification = useNotification();

  const blogs = useBlogs();

  const [action, setAction] = useState(null);
  const [actionError, setActionError] = useState("");
  const [mutating, setMutating] = useState(false);

  const lock = useRef(false);

  const fetchCategories = useCallback(
    (signal) =>
      blogCategoryApi.getAll({ limit: 100 }, signal),
    []
  );

  const categoryQuery = useFetch(fetchCategories);

  const categories = Array.isArray(categoryQuery.data)
    ? categoryQuery.data
    : categoryQuery.data?.items || [];

  const openAction = (value) => {
    setActionError("");
    setAction(value);
  };

  const confirmAction = async () => {
    if (!action || lock.current) return;

    lock.current = true;
    setMutating(true);
    setActionError("");

    try {
      if (action.type === "delete") {
        await blogApi.remove(action.blog._id);
      }

      if (action.type === "status") {
        await blogApi.updateStatus(
          action.blog._id,
          action.status
        );
      }

      notification.success("Blog updated");

      setAction(null);

      if (
        action.type === "delete" &&
        blogs.items.length === 1 &&
        blogs.pagination?.page > 1
      ) {
        blogs.changePage(blogs.pagination.page - 1);
      } else {
        blogs.refetch();
      }
    } catch (error) {
      setActionError(getErrorMessage(error));
    } finally {
      lock.current = false;
      setMutating(false);
    }
  };

  const handleFeatured = async (blog, value) => {
    if (lock.current) return;

    lock.current = true;
    setMutating(true);

    try {
      await blogApi.updateFeatured(blog._id, value);

      notification.success("Featured status updated");

      blogs.refetch();
    } catch (error) {
      notification.error(getErrorMessage(error));
    } finally {
      lock.current = false;
      setMutating(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Blogs Management"
        description="Create and manage website articles."
      >
        <Button
          variant="outline"
          onClick={() => navigate(ROUTES.BLOG_CATEGORIES)}
        >
          <FolderOpen className="size-4" />
          Categories
        </Button>

        <Button onClick={() => navigate(ROUTES.BLOG_CREATE)}>
          <Plus className="size-4" />
          Create Blog
        </Button>
      </PageHeader>

      {categoryQuery.error && (
        <ErrorState
          message={categoryQuery.error}
          onRetry={categoryQuery.refetch}
        />
      )}

      <BlogFilters blogs={blogs} categories={categories} />

      <BlogTable
        blogs={blogs}
        disabled={mutating}
        onEdit={(blog) =>
          navigate(
            generatePath(ROUTES.BLOG_EDIT, { id: blog._id })
          )
        }
        onDelete={(blog) =>
          openAction({ type: "delete", blog })
        }
        onStatusChange={(blog, status) =>
          openAction({ type: "status", blog, status })
        }
        onFeaturedChange={handleFeatured}
      />

      {blogs.pagination && (
        <TablePagination
          pagination={blogs.pagination}
          onPageChange={blogs.changePage}
          onLimitChange={blogs.changeLimit}
          disabled={blogs.loading || mutating}
        />
      )}

      <ConfirmDialog
        open={Boolean(action)}
        onOpenChange={(open) => {
          if (!open && !mutating) setAction(null);
        }}
        title={
          action?.type === "delete"
            ? "Delete Blog?"
            : action?.status === "published"
              ? "Publish Blog?"
              : "Unpublish Blog?"
        }
        description={
          action?.type === "delete"
            ? "This permanently removes the draft article."
            : action?.status === "published"
              ? "The article will become publicly available if publication requirements are satisfied."
              : "The article will be hidden from the public website."
        }
        confirmLabel={
          action?.type === "delete" ? "Delete" : "Confirm"
        }
        variant={
          action?.type === "delete"
            ? "destructive"
            : "default"
        }
        loading={mutating}
        error={actionError}
        onConfirm={confirmAction}
      />
    </div>
  );
}
