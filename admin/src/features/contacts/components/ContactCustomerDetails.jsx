import { UserRound, Mail, Phone } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import {
  getDisplayValue,
} from "../utils/contact.utils";

export function ContactCustomerDetails({ contact }) {
  const fields = [
    ["Customer Name", contact.name],
    ["Email Address", contact.email],
    ["Phone Number", contact.phone],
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

          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 text-sm text-teal-700 hover:underline"
            >
              <Mail className="size-4" />
              Reply via Email
            </a>
          )}

          {contact.phone && (
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-2 text-sm text-teal-700 hover:underline"
            >
              <Phone className="size-4" />
              Call Customer
            </a>
          )}

        </div>

      </CardContent>

    </Card>
  );
}
