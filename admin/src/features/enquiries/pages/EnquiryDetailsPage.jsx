import { useState, useRef } from "react";

import { useParams, Link } from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { PageHeader } from "@/shared/components/PageHeader";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";

import { ROUTES } from "@/shared/constants/routes.constants";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { formatDateTime } from "@/shared/utils/formatDate";

import { enquiryApi } from "../api/enquiryApi";
import { useEnquiryDetails } from "../hooks/useEnquiryDetails";

import { EnquiryStatusBadge } from "../components/EnquiryStatusBadge";

import { EnquiryCustomerDetails } from "../components/EnquiryCustomerDetails";

import { EnquiryTravelDetails } from "../components/EnquiryTravelDetails";

import { EnquiryNotes } from "../components/EnquiryNotes";

import { EnquiryStatusHistory } from "../components/EnquiryStatusHistory";

import { EnquiryActions } from "../components/EnquiryActions";

import {
  getSourceLabel,
  getStatusLabel,
} from "../utils/enquiry.utils";

export default function EnquiryDetailsPage() {
  const { id } = useParams();

  const { enquiry, loading, error, refetch } =
    useEnquiryDetails(id);

  const notification = useNotification();

  const [saving, setSaving] = useState(false);
  const [action, setAction] = useState(null);
  const [actionError, setActionError] = useState("");

  const mutationLock = useRef(false);

  const runMutation = async (callback) => {
    if (mutationLock.current) {
      throw new Error("Another update is in progress");
    }

    mutationLock.current = true;
    setSaving(true);

    try {
      await callback();
      refetch();
    } finally {
      mutationLock.current = false;
      setSaving(false);
    }
  };

  const openAction = (type, value) => {
    if (mutationLock.current) return;

    setActionError("");
    setAction({ type, value });
  };

  const confirmAction = async () => {
    if (!action) return;

    setActionError("");

    try {
      await runMutation(async () => {
        if (action.type === "status") {
          await enquiryApi.updateStatus(id, action.value);

          notification.success("Enquiry status updated");
        }

        if (action.type === "archive") {
          await enquiryApi.updateArchive(id, action.value);

          notification.success(
            action.value
              ? "Enquiry archived"
              : "Enquiry restored"
          );
        }
      });

      setAction(null);
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  const handleReadChange = async (value) => {
    try {
      await runMutation(async () => {
        await enquiryApi.updateRead(id, value);

        notification.success(
          value ? "Marked as read" : "Marked as unread"
        );
      });
    } catch (error) {
      notification.error(getErrorMessage(error));
    }
  };

  const handleAddNote = async (message) => {
    await runMutation(async () => {
      await enquiryApi.addNote(id, message);

      notification.success("Internal note added");
    });
  };

  if (loading && !enquiry) {
    return <LoadingState message="Loading enquiry..." />;
  }

  if (error || !enquiry || enquiry._id !== id) {
    return (
      <ErrorState
        message={error || "Enquiry unavailable"}
        onRetry={refetch}
      />
    );
  }

  const busy = saving || loading;

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild>
        <Link to={ROUTES.ENQUIRIES}>
          <ArrowLeft className="size-4" />
          Back to Enquiries
        </Link>
      </Button>

      <PageHeader
        title={enquiry.referenceNumber}
        description="Customer charter enquiry details"
      >
        <EnquiryStatusBadge status={enquiry.status} />
      </PageHeader>

      {enquiry.isArchived && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          This enquiry is archived. Restore it before
          updating its status or adding notes.
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          <div className="grid gap-5 lg:grid-cols-2">
            <EnquiryCustomerDetails enquiry={enquiry} />

            <EnquiryTravelDetails enquiry={enquiry} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Message</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                {enquiry.message || "No message provided."}
              </p>
            </CardContent>
          </Card>

          <EnquiryNotes
            notes={enquiry.notes || []}
            onAddNote={handleAddNote}
            disabled={busy || enquiry.isArchived}
          />
        </div>

        <div className="space-y-6">
          <EnquiryActions
            enquiry={enquiry}
            disabled={busy}
            onStatusChange={(value) =>
              openAction("status", value)
            }
            onReadChange={handleReadChange}
            onArchiveChange={(value) =>
              openAction("archive", value)
            }
          />

          <Card>
            <CardHeader>
              <CardTitle>Enquiry Information</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">
                  Source
                </p>
                <p>{getSourceLabel(enquiry.source)}</p>
              </div>

              <div>
                <p className="text-muted-foreground">
                  Received At
                </p>
                <p>{formatDateTime(enquiry.createdAt)}</p>
              </div>

              <div>
                <p className="text-muted-foreground">
                  Last Updated
                </p>
                <p>{formatDateTime(enquiry.updatedAt)}</p>
              </div>

              <div>
                <p className="text-muted-foreground">
                  Consent
                </p>
                <p>
                  {enquiry.consentAccepted
                    ? "Accepted"
                    : "Not recorded"}
                </p>
              </div>
            </CardContent>
          </Card>

          <EnquiryStatusHistory
            history={enquiry.statusHistory || []}
            createdAt={enquiry.createdAt}
          />
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(action)}
        onOpenChange={(open) => {
          if (!open && !saving) setAction(null);
        }}
        title={
          action?.type === "status"
            ? "Update Enquiry Status?"
            : action?.value
              ? "Archive Enquiry?"
              : "Restore Enquiry?"
        }
        description={
          action?.type === "status"
            ? `Change status to ${getStatusLabel(action.value)}?`
            : action?.value
              ? "Move this enquiry to the archive. Its data will be retained."
              : "Move this enquiry back to the inbox."
        }
        confirmLabel="Confirm"
        variant="default"
        loading={saving}
        error={actionError}
        onConfirm={confirmAction}
      />
    </div>
  );
}
