import { useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/shared/components/PageHeader";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";

import { useFetch } from "@/shared/hooks/useFetch";
import { useNotification } from "@/shared/components/notifications/useNotification";

import { ROUTES } from "@/shared/constants/routes.constants";

import { BlogForm } from "../components/BlogForm";
import { blogApi } from "../api/blogApi";
import { blogCategoryApi } from "../categories/api/categoryApi";

export default function CreateBlogPage() {
  const navigate = useNavigate();
  const notification = useNotification();

  const createdId = useRef(null);

  const fetchCategories = useCallback(
    (signal) =>
      blogCategoryApi.getAll({ limit: 100 }, signal),
    []
  );

  const { data, loading, error, refetch } =
    useFetch(fetchCategories);

  const categories = Array.isArray(data)
    ? data
    : data?.items || [];

  const handleSave = async (values, action) => {
    let blog;

    if (createdId.current) {
      blog = await blogApi.update(
        createdId.current,
        values
      );
    } else {
      blog = await blogApi.create(values);

      createdId.current = blog._id;
    }

    if (action === "publish") {
      try {
        await blogApi.updateStatus(blog._id, "published");
      } catch (error) {
        notification.warning(
          "Draft saved",
          "Publishing failed. Review the article and try again."
        );

        throw error;
      }
    }

    notification.success(
      action === "publish"
        ? "Blog published"
        : "Draft saved"
    );

    navigate(ROUTES.BLOGS);
  };

  if (loading && !data) return <LoadingState />;

  if (error && !data) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Blog"
        description="Write and publish a new aviation article."
      />

      <BlogForm
        categories={categories}
        categoryLoading={loading}
        categoryError={error}
        onRefreshCategories={refetch}
        onSave={handleSave}
        onCancel={() => navigate(ROUTES.BLOGS)}
      />
    </div>
  );
}
