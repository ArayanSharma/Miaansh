import { useState, useRef } from "react";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";

import { TablePagination } from "@/shared/components/TablePagination";

import { ConfirmDialog } from "@/shared/components/ConfirmDialog";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { useTestimonials } from "../hooks/useTestimonials";

import { testimonialApi } from "../api/testimonialApi";

import { TestimonialFilters } from "../components/TestimonialFilters";

import { TestimonialGrid } from "../components/TestimonialGrid";

import { TestimonialDialog } from "../components/TestimonialDialog";

export default function TestimonialsPage() {
  const testimonials = useTestimonials();
  const notification = useNotification();

  const [editor, setEditor] = useState(null);
  const [action, setAction] = useState(null);

  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const mutationLock = useRef(false);

  const openCreate = () => {
    if (mutationLock.current) return;

    setEditor({ testimonial: null });
  };

  const openEdit = (testimonial) => {
    if (mutationLock.current) return;

    setEditor({ testimonial });
  };

  const handleSave = async (values) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setSaving(true);

    try {
      if (editor?.testimonial) {
        await testimonialApi.update(
          editor.testimonial._id,
          values
        );

        notification.success("Testimonial updated");
      } else {
        await testimonialApi.create({
          ...values,
          status: "inactive",
          isFeatured: false,
        });

        notification.success(
          "Testimonial created",
          "Activate it when ready to display on the website."
        );
      }

      setEditor(null);
      testimonials.refetch();
    } finally {
      mutationLock.current = false;
      setSaving(false);
    }
  };

  const openAction = (value) => {
    if (mutationLock.current) return;

    setActionError("");
    setAction(value);
  };

  const confirmAction = async () => {
    if (!action || mutationLock.current) return;

    mutationLock.current = true;
    setSaving(true);
    setActionError("");

    try {
      if (action.type === "delete") {
        await testimonialApi.remove(action.testimonial._id);

        notification.success("Testimonial deleted");
      }

      if (action.type === "status") {
        await testimonialApi.updateStatus(
          action.testimonial._id,
          action.status
        );

        notification.success(
          action.status === "active"
            ? "Testimonial activated"
            : "Testimonial deactivated"
        );
      }

      setAction(null);

      if (
        action.type === "delete" &&
        testimonials.items.length === 1 &&
        testimonials.pagination?.page > 1
      ) {
        testimonials.changePage(
          testimonials.pagination.page - 1
        );
      } else {
        testimonials.refetch();
      }
    } catch (error) {
      setActionError(getErrorMessage(error));
    } finally {
      mutationLock.current = false;
      setSaving(false);
    }
  };

  const handleFeatured = async (testimonial, value) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setSaving(true);

    try {
      await testimonialApi.updateFeatured(
        testimonial._id,
        value
      );

      notification.success(
        value
          ? "Testimonial marked as featured"
          : "Testimonial removed from featured"
      );

      testimonials.refetch();
    } catch (error) {
      notification.error(getErrorMessage(error));
    } finally {
      mutationLock.current = false;
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Testimonials Management"
        description="Manage customer feedback, ratings and website testimonials."
      >
        <Button disabled={saving} onClick={openCreate}>
          <Plus className="size-4" />
          Add Testimonial
        </Button>
      </PageHeader>

      <TestimonialFilters
        testimonials={testimonials}
        disabled={saving}
      />

      <TestimonialGrid
        items={testimonials.items}
        loading={testimonials.loading}
        error={testimonials.error}
        onRetry={testimonials.refetch}
        onCreate={openCreate}
        disabled={saving}
        onEdit={openEdit}
        onDelete={(testimonial) =>
          openAction({
            type: "delete",
            testimonial,
          })
        }
        onStatusChange={(testimonial, status) =>
          openAction({
            type: "status",
            testimonial,
            status,
          })
        }
        onFeaturedChange={handleFeatured}
      />

      {testimonials.pagination && (
        <TablePagination
          pagination={testimonials.pagination}
          onPageChange={testimonials.changePage}
          onLimitChange={testimonials.changeLimit}
          disabled={testimonials.loading || saving}
        />
      )}

      <TestimonialDialog
        open={Boolean(editor)}
        testimonial={editor?.testimonial}
        saving={saving}
        onOpenChange={(open) => {
          if (!open && !saving) setEditor(null);
        }}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={Boolean(action)}
        onOpenChange={(open) => {
          if (!open && !saving) setAction(null);
        }}
        title={
          action?.type === "delete"
            ? "Delete Testimonial?"
            : action?.status === "active"
              ? "Activate Testimonial?"
              : "Deactivate Testimonial?"
        }
        description={
          action?.type === "delete"
            ? "This permanently removes the testimonial. This action cannot be undone."
            : action?.status === "active"
              ? "This testimonial will become eligible for display on the public website."
              : "This testimonial will be hidden from the public website."
        }
        confirmLabel={
          action?.type === "delete"
            ? "Delete"
            : action?.status === "active"
              ? "Activate"
              : "Deactivate"
        }
        variant={
          action?.type === "delete"
            ? "destructive"
            : "default"
        }
        loading={saving}
        error={actionError}
        onConfirm={confirmAction}
      />
    </div>
  );
}
