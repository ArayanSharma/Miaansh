import { MessageSquare } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export function ContactMessage({ contact }) {
  return (
    <Card>

      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="size-5" />
          Customer Message
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">

        <div className="space-y-2">

          <p className="text-sm text-muted-foreground">
            Subject
          </p>

          <h3 className="break-words text-lg font-semibold">
            {contact.subject}
          </h3>

        </div>

        <div className="border-t pt-4">

          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
            {contact.message}
          </p>

        </div>

      </CardContent>

    </Card>
  );
}
