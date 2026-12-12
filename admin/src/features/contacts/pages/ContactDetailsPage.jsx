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

import { useNotification } from
  "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { formatDateTime } from "@/shared/utils/formatDate";

import { contactApi } from "../api/contactApi";
import { useContactDetails } from "../hooks/useContactDetails";

import { ContactStatusBadge } from
  "../components/ContactStatusBadge";

import { ContactCustomerDetails } from
  "../components/ContactCustomerDetails";

import { ContactMessage } from
  "../components/ContactMessage";

import { ContactNotes } from
  "../components/ContactNotes";

import { ContactStatusHistory } from
  "../components/ContactStatusHistory";

import { ContactActions } from
  "../components/ContactActions";

import {
  getContactStatusLabel,
  getContactSourceLabel,
} from "../utils/contact.utils";

export default function ContactDetailsPage() {
  const { id } = useParams();

  return <ContactDetailsContent key={id} id={id} />;
}

function ContactDetailsContent({ id }) {
  const {
    contact,
    loading,
    error,
    refetch,
  } = useContactDetails(id);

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
          await contactApi.updateStatus(
            id,
            action.value
          );

          notification.success("Message status updated");
        }

        if (action.type === "archive") {
          await contactApi.updateArchive(
            id,
            action.value
          );

          notification.success(
            action.value
              ? "Message archived"
              : "Message restored"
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
        await contactApi.updateRead(id, value);

        notification.success(
          value
            ? "Marked as read"
            : "Marked as unread"
        );
      });

    } catch (error) {
      notification.error(getErrorMessage(error));
    }
  };

  const handleAddNote = async (message) => {
    await runMutation(async () => {
      await contactApi.addNote(id, message);

      notification.success("Internal note added");
    });
  };

  if (loading && !contact) {
    return (
      <LoadingState message="Loading contact message..." />
    );
  }

  if (error || !contact || contact._id !== id) {
    return (
      <div className="space-y-4">

        <Button variant="ghost" asChild>
          <Link to={ROUTES.CONTACTS}>
            <ArrowLeft className="size-4" />
            Back to Contacts
          </Link>
        </Button>

        <ErrorState
          message={error || "Contact message unavailable"}
          onRetry={refetch}
        />

      </div>
    );
  }

  const busy = saving || loading;

  return (
    <div className="space-y-6">

      <Button variant="ghost" asChild>
        <Link to={ROUTES.CONTACTS}>
          <ArrowLeft className="size-4" />
          Back to Contacts
        </Link>
      </Button>

      <PageHeader
        title={contact.referenceNumber}
        description="Contact message details"
      >
        <ContactStatusBadge status={contact.status} />
      </PageHeader>

      {contact.isArchived && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          This message is archived. Restore it before
          updating its status or adding notes.
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">

        <div className="min-w-0 space-y-6">

          <ContactCustomerDetails contact={contact} />

          <ContactMessage contact={contact} />

          <ContactNotes
            notes={contact.notes || []}
            disabled={busy || contact.isArchived}
            onAddNote={handleAddNote}
          />

        </div>

        <div className="space-y-6">

          <ContactActions
            contact={contact}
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
              <CardTitle>Message Information</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 text-sm">

              <div>
                <p className="text-muted-foreground">
                  Source
                </p>

                <p>
                  {getContactSourceLabel(contact.source)}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">
                  Received At
                </p>

                <p>
                  {formatDateTime(contact.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">
                  Last Updated
                </p>

                <p>
                  {formatDateTime(contact.updatedAt)}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">
                  Consent
                </p>

                <p>
                  {contact.consentAccepted
                    ? "Accepted"
                    : "Not recorded"}
                </p>

                {contact.consentAcceptedAt && (
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(
                      contact.consentAcceptedAt
                    )}
                  </p>
                )}
              </div>

            </CardContent>

          </Card>

          <ContactStatusHistory
            history={contact.statusHistory || []}
            createdAt={contact.createdAt}
          />

        </div>

      </div>

      <ConfirmDialog
        open={Boolean(action)}

        onOpenChange={(open) => {
          if (!open && !saving) {
            setAction(null);
          }
        }}

        title={
          action?.type === "status"
            ? "Update Message Status?"
            : action?.value
              ? "Archive Message?"
              : "Restore Message?"
        }

        description={
          action?.type === "status"
            ? `Change status to ${getContactStatusLabel(action.value)}?`
            : action?.value
              ? "Move this closed message to the archive."
              : "Restore this message to the inbox."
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
