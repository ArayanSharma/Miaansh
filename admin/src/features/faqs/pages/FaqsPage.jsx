import { useState, useRef } from "react";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";

import { ErrorState } from "@/shared/components/ErrorState";

import { TablePagination } from "@/shared/components/TablePagination";

import { ConfirmDialog } from "@/shared/components/ConfirmDialog";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { useFaqs } from "../hooks/useFaqs";
import { useFaqServices } from "../hooks/useFaqServices";

import { faqApi } from "../api/faqApi";

import { FaqFilters } from "../components/FaqFilters";
import { FaqList } from "../components/FaqList";
import { FaqDialog } from "../components/FaqDialog";

export default function FaqsPage() {
  const faqs = useFaqs();
  const serviceQuery = useFaqServices();

  const notification = useNotification();

  const [editor, setEditor] = useState(null);
  const [action, setAction] = useState(null);

  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const mutationLock = useRef(false);

  const openCreate = () => {
    if (mutationLock.current) return;

    setEditor({ faq: null });
  };

  const openEdit = (faq) => {
    if (mutationLock.current) return;

    setEditor({ faq });
  };

  const handleSave = async (values) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setSaving(true);

    try {
      if (editor?.faq) {
        await faqApi.update(editor.faq._id, values);

        notification.success("FAQ updated");
      } else {
        await faqApi.create(values);

        notification.success(
          values.status === "active"
            ? "FAQ created and published"
            : "FAQ created (hidden)"
        );
      }

      setEditor(null);
      faqs.refetch();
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
        await faqApi.remove(action.faq._id);

        notification.success("FAQ deleted");
      }

      if (action.type === "status") {
        await faqApi.updateStatus(
          action.faq._id,
          action.status
        );

        notification.success(
          action.status === "active"
            ? "FAQ activated"
            : "FAQ deactivated"
        );
      }

      setAction(null);

      if (
        action.type === "delete" &&
        faqs.items.length === 1 &&
        faqs.pagination?.page > 1
      ) {
        faqs.changePage(faqs.pagination.page - 1);
      } else {
        faqs.refetch();
      }
    } catch (error) {
      setActionError(getErrorMessage(error));
    } finally {
      mutationLock.current = false;
      setSaving(false);
    }
  };

  const handleFeatured = async (faq, value) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setSaving(true);

    try {
      await faqApi.updateFeatured(faq._id, value);

      notification.success(
        value
          ? "FAQ marked as featured"
          : "FAQ removed from featured"
      );

      faqs.refetch();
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
        title="FAQs Management"
        description="Manage general and service-specific frequently asked questions."
      >
        <Button disabled={saving} onClick={openCreate}>
          <Plus className="size-4" />
          Add FAQ
        </Button>
      </PageHeader>

      {serviceQuery.error && (
        <ErrorState
          title="Unable to load services"
          message={serviceQuery.error}
          onRetry={serviceQuery.refetch}
        />
      )}

      <FaqFilters
        faqs={faqs}
        services={serviceQuery.services}
        disabled={saving}
      />

      <FaqList
        items={faqs.items}
        loading={faqs.loading}
        error={faqs.error}
        onRetry={faqs.refetch}
        onCreate={openCreate}
        disabled={saving}
        onEdit={openEdit}
        onDelete={(faq) =>
          openAction({
            type: "delete",
            faq,
          })
        }
        onStatusChange={(faq, status) =>
          openAction({
            type: "status",
            faq,
            status,
          })
        }
        onFeaturedChange={handleFeatured}
      />

      {faqs.pagination && (
        <TablePagination
          pagination={faqs.pagination}
          onPageChange={faqs.changePage}
          onLimitChange={faqs.changeLimit}
          disabled={faqs.loading || saving}
        />
      )}

      <FaqDialog
        open={Boolean(editor)}
        faq={editor?.faq}
        services={serviceQuery.services}
        servicesLoading={serviceQuery.loading}
        saving={saving}
        onOpenChange={(open) => {
          if (!open && !saving) {
            setEditor(null);
          }
        }}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={Boolean(action)}
        onOpenChange={(open) => {
          if (!open && !saving) {
            setAction(null);
          }
        }}
        title={
          action?.type === "delete"
            ? "Delete FAQ?"
            : action?.status === "active"
              ? "Activate FAQ?"
              : "Deactivate FAQ?"
        }
        description={
          action?.type === "delete"
            ? "This permanently removes the FAQ."
            : action?.status === "active"
              ? "This FAQ will become eligible for display on the public website."
              : "This FAQ will be hidden from the public website."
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
