import {
  Archive,
  ArchiveRestore,
  Mail,
  MailOpen,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import {
  CONTACT_STATUS_OPTIONS,
} from "../constants/contact.constants";

import {
  canArchiveContact,
} from "../utils/contact.utils";

export function ContactActions({
  contact,
  disabled,
  onStatusChange,
  onReadChange,
  onArchiveChange,
}) {
  const archiveAllowed =
    contact.isArchived ||
    canArchiveContact(contact);

  return (
    <Card>

      <CardHeader>
        <CardTitle>Message Actions</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">

        <div className="space-y-2">

          <label
            htmlFor="contact-status"
            className="text-sm font-medium"
          >
            Update Status
          </label>

          <select
            id="contact-status"
            value={contact.status}
            disabled={disabled || contact.isArchived}
            className="h-10 w-full rounded-md border bg-background px-3"
            onChange={(event) =>
              onStatusChange(event.target.value)
            }
          >

            {CONTACT_STATUS_OPTIONS.map((item) => (
              <option
                key={item.value}
                value={item.value}
              >
                {item.label}
              </option>
            ))}

          </select>

        </div>

        <Button
          variant="outline"
          className="w-full"
          disabled={disabled}
          onClick={() => onReadChange(!contact.isRead)}
        >

          {contact.isRead ? (
            <Mail className="size-4" />
          ) : (
            <MailOpen className="size-4" />
          )}

          {contact.isRead
            ? "Mark as Unread"
            : "Mark as Read"}

        </Button>

        <Button
          variant="outline"
          className="w-full"
          disabled={disabled || !archiveAllowed}
          onClick={() =>
            onArchiveChange(!contact.isArchived)
          }
        >

          {contact.isArchived ? (
            <ArchiveRestore className="size-4" />
          ) : (
            <Archive className="size-4" />
          )}

          {contact.isArchived
            ? "Restore Message"
            : "Archive Message"}

        </Button>

        {!archiveAllowed && (
          <p className="text-xs text-muted-foreground">
            Close this message before archiving.
          </p>
        )}

      </CardContent>

    </Card>
  );
}
