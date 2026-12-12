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

import { ENQUIRY_STATUS_OPTIONS } from "../constants/enquiry.constants";

export function EnquiryActions({
  enquiry,
  disabled,
  onStatusChange,
  onReadChange,
  onArchiveChange,
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Enquiry Actions</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-status"
            className="text-sm font-medium"
          >
            Update Status
          </label>

          <select
            id="enquiry-status"
            value={enquiry.status}
            disabled={disabled || enquiry.isArchived}
            className="h-10 w-full rounded-md border bg-background px-3"
            onChange={(event) =>
              onStatusChange(event.target.value)
            }
          >
            {ENQUIRY_STATUS_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <Button
          variant="outline"
          className="w-full"
          disabled={disabled}
          onClick={() => onReadChange(!enquiry.isRead)}
        >
          {enquiry.isRead ? (
            <Mail className="size-4" />
          ) : (
            <MailOpen className="size-4" />
          )}

          {enquiry.isRead ? "Mark as Unread" : "Mark as Read"}
        </Button>

        <Button
          variant="outline"
          className="w-full"
          disabled={disabled}
          onClick={() =>
            onArchiveChange(!enquiry.isArchived)
          }
        >
          {enquiry.isArchived ? (
            <ArchiveRestore className="size-4" />
          ) : (
            <Archive className="size-4" />
          )}

          {enquiry.isArchived
            ? "Restore Enquiry"
            : "Archive Enquiry"}
        </Button>
      </CardContent>
    </Card>
  );
}
