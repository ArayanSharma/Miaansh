import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STATUS_STYLES = {
  active: "border-green-200 bg-green-50 text-green-700",
  published: "border-green-200 bg-green-50 text-green-700",
  converted: "border-green-200 bg-green-50 text-green-700",
  responded: "border-green-200 bg-green-50 text-green-700",

  inactive: "border-slate-200 bg-slate-100 text-slate-600",
  draft: "border-slate-200 bg-slate-100 text-slate-600",
  closed: "border-slate-200 bg-slate-100 text-slate-600",
  archived: "border-slate-200 bg-slate-100 text-slate-600",

  new: "border-blue-200 bg-blue-50 text-blue-700",
  contacted: "border-blue-200 bg-blue-50 text-blue-700",

  "in-review":
    "border-amber-200 bg-amber-50 text-amber-700",

  quoted: "border-purple-200 bg-purple-50 text-purple-700",

  visible: "border-green-200 bg-green-50 text-green-700",

  hidden: "border-slate-200 bg-slate-100 text-slate-600",
};

export function StatusBadge({ status, className }) {
  const normalizedStatus = String(
    status || "unknown"
  ).toLowerCase();

  const label = normalizedStatus
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <Badge
      variant="outline"
      className={cn(
        "whitespace-nowrap font-medium",
        STATUS_STYLES[normalizedStatus] ||
          "border-slate-200 bg-slate-100 text-slate-600",
        className
      )}
    >
      {label}
    </Badge>
  );
}
