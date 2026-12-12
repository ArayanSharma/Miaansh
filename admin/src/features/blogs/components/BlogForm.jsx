import { useRef } from "react";

import { useForm, FormProvider } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { blogSchema } from "../schemas/blog.schema";

import {
  normalizeBlogValues,
  prepareBlogContent,
} from "../utils/blog.utils";

import { BlogBasicFields } from "./BlogBasicFields";
import { BlogAuthorFields } from "./BlogAuthorFields";
import { BlogSeoFields } from "./BlogSeoFields";
import { BlogPublishingFields } from "./BlogPublishingFields";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

export function BlogForm({
  blog,
  categories,
  categoryLoading,
  categoryError,
  onRefreshCategories,
  onSave,
  onCancel,
}) {
  const action = useRef("save");

  const methods = useForm({
    resolver: zodResolver(blogSchema),
    defaultValues: normalizeBlogValues(blog),
  });

  const {
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = methods;

  const submit = async (values) => {
    try {
      const prepared = prepareBlogContent(values.content);

      await onSave(
        {
          ...values,
          content: prepared.content,
        },
        action.current
      );
    } catch (error) {
      applyValidationErrors(error, setError);

      setError("root.server", {
        message: getErrorMessage(error),
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(event) => handleSubmit(submit)(event)}
        className="space-y-6"
      >
        <div className="flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="outline"
            disabled={isSubmitting}
            onClick={() => {
              action.current = "save";
            }}
          >
            {isSubmitting
              ? "Saving..."
              : blog?.status === "published"
                ? "Save Changes"
                : "Save Draft"}
          </Button>

          {blog?.status !== "published" && (
            <Button
              type="submit"
              disabled={isSubmitting}
              onClick={() => {
                action.current = "publish";
              }}
            >
              Publish Blog
            </Button>
          )}
        </div>

        {errors.root?.server && (
          <p
            role="alert"
            className="rounded-md bg-red-50 p-3 text-sm text-red-700"
          >
            {errors.root.server.message}
          </p>
        )}

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Article Information</CardTitle>
              </CardHeader>

              <CardContent>
                <BlogBasicFields disabled={isSubmitting} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>SEO Settings</CardTitle>
              </CardHeader>

              <CardContent>
                <BlogSeoFields disabled={isSubmitting} />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Publishing Settings</CardTitle>
              </CardHeader>

              <CardContent>
                <BlogPublishingFields
                  blog={blog}
                  categories={categories}
                  categoryLoading={categoryLoading}
                  categoryError={categoryError}
                  onRefreshCategories={onRefreshCategories}
                  disabled={isSubmitting}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Author Information</CardTitle>
              </CardHeader>

              <CardContent>
                <BlogAuthorFields disabled={isSubmitting} />
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
