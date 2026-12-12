import { UserRound } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { getDisplayValue } from "../utils/enquiry.utils";

export function EnquiryCustomerDetails({ enquiry }) {
  const fields = [
    ["Customer Name", enquiry.name],
    ["Email Address", enquiry.email],
    ["Phone Number", enquiry.phone],
    ["Company", enquiry.company],
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserRound className="size-5" />
          Customer Information
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {fields.map(([label, value]) => (
          <div key={label} className="space-y-1">
            <p className="text-sm text-muted-foreground">
              {label}
            </p>

            <p className="break-words font-medium">
              {getDisplayValue(value)}
            </p>
          </div>
        ))}

        <div className="flex flex-wrap gap-4 border-t pt-4">
          {enquiry.email && (
            <a
              href={`mailto:${enquiry.email}`}
              className="text-sm text-teal-700 hover:underline"
            >
              Send Email
            </a>
          )}

          {enquiry.phone && (
            <a
              href={`tel:${enquiry.phone}`}
              className="text-sm text-teal-700 hover:underline"
            >
              Call Customer
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
