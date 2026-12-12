import { useCallback } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { PageHeader } from "@/shared/components/PageHeader";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";

import { useFetch } from "@/shared/hooks/useFetch";
import { useNotification } from "@/shared/components/notifications/useNotification";

import { ROUTES } from "@/shared/constants/routes.constants";

import { BlogForm } from "../components/BlogForm";
import { blogApi } from "../api/blogApi";
import { blogCategoryApi } from "../categories/api/categoryApi";

export default function EditBlogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const notification = useNotification();

  const fetchData = useCallback(
    async (signal) => {
      const [blog, categories] = await Promise.all([
        blogApi.getById(id, signal),

        blogCategoryApi.getAll({ limit: 100 }, signal),
      ]);

      return {
        blog,
        categories: Array.isArray(categories)
          ? categories
          : categories?.items || [],
      };
    },
    [id]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchData);

  const handleSave = async (values, action) => {
    await blogApi.update(id, values);

    if (action === "publish") {
      await blogApi.updateStatus(id, "published");
    }

    notification.success("Blog updated");

    navigate(ROUTES.BLOGS);
  };

  if (loading && !data) return <LoadingState />;

  if (error && !data) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  if (!data?.blog) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Blog"
        description="Update article content and publishing settings."
      />

      <BlogForm
        key={data.blog._id}
        blog={data.blog}
        categories={data.categories}
        categoryLoading={loading}
        categoryError={error}
        onRefreshCategories={refetch}
        onSave={handleSave}
        onCancel={() => navigate(ROUTES.BLOGS)}
      />
    </div>
  );
}
