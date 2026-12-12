import { Plane } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { formatDate } from "@/shared/utils/formatDate";

import {
  getDisplayValue,
  getServiceTitle,
  getTripTypeLabel,
} from "../utils/enquiry.utils";

export function EnquiryTravelDetails({ enquiry }) {
  const fields = [
    ["Selected Service", getServiceTitle(enquiry)],
    ["Departure", enquiry.departure],
    ["Destination", enquiry.destination],
    ["Trip Type", getTripTypeLabel(enquiry.tripType)],

    [
      "Travel Date",
      enquiry.travelDate
        ? formatDate(enquiry.travelDate)
        : null,
    ],

    [
      "Return Date",
      enquiry.returnDate
        ? formatDate(enquiry.returnDate)
        : null,
    ],

    ["Passengers", enquiry.passengers],
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plane className="size-5" />
          Travel Information
        </CardTitle>
      </CardHeader>

      <CardContent className="grid gap-4 sm:grid-cols-2">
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
      </CardContent>
    </Card>
  );
}
