import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import {
  getContactStatusLabel,
} from "../utils/contact.utils";

const STATUS_STYLES = {
  new: "bg-blue-100 text-blue-700",
  "in-review": "bg-amber-100 text-amber-700",
  responded: "bg-green-100 text-green-700",
  closed: "bg-slate-100 text-slate-700",
};

export function ContactStatusBadge({ status }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-transparent",
        STATUS_STYLES[status] ||
          "bg-slate-100 text-slate-700"
      )}
    >
      {getContactStatusLabel(status)}
    </Badge>
  );
}
