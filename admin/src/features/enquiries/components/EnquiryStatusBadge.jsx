import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { getStatusLabel } from "../utils/enquiry.utils";

const STATUS_STYLES = {
  new: "bg-blue-100 text-blue-700",
  "in-review": "bg-amber-100 text-amber-700",
  contacted: "bg-cyan-100 text-cyan-700",
  quoted: "bg-purple-100 text-purple-700",
  converted: "bg-green-100 text-green-700",
  closed: "bg-slate-100 text-slate-700",
};

export function EnquiryStatusBadge({ status }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-transparent",
        STATUS_STYLES[status] ||
          "bg-slate-100 text-slate-700"
      )}
    >
      {getStatusLabel(status)}
    </Badge>
  );
}
