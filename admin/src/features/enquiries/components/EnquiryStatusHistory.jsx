import { History, ArrowRight } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { formatDateTime } from "@/shared/utils/formatDate";

import { EnquiryStatusBadge } from "./EnquiryStatusBadge";

export function EnquiryStatusHistory({
  history = [],
  createdAt,
}) {
  const sortedHistory = [...history].sort(
    (a, b) => new Date(b.changedAt) - new Date(a.changedAt)
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="size-5" />
          Status History
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="ml-2 space-y-6 border-l pl-5">
          {sortedHistory.map((item, index) => (
            <div
              key={item._id || index}
              className="relative space-y-2"
            >
              <span className="absolute -left-[25px] top-2 size-2.5 rounded-full bg-teal-700" />

              <div className="flex flex-wrap items-center gap-2">
                {item.from && (
                  <>
                    <EnquiryStatusBadge status={item.from} />

                    <ArrowRight className="size-3 text-muted-foreground" />
                  </>
                )}

                <EnquiryStatusBadge status={item.to} />
              </div>

              <p className="text-sm text-muted-foreground">
                Updated by {item.changedBy?.name || "Admin"}
              </p>

              <p className="text-xs text-muted-foreground">
                {formatDateTime(item.changedAt)}
              </p>
            </div>
          ))}

          <div className="relative space-y-1">
            <span className="absolute -left-[25px] top-2 size-2.5 rounded-full bg-blue-600" />

            <p className="text-sm font-medium">
              Enquiry Received
            </p>

            <p className="text-xs text-muted-foreground">
              {formatDateTime(createdAt)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
