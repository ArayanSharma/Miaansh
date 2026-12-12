import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

function isMissing(value) {
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "string") return !value.trim();
  return value == null;
}

export function HomepageSectionDetails({ config, content = {}, publicStatus }) {
  const missing = Object.entries(config.fields ?? {})
    .filter(([key]) => isMissing(key.split(".").reduce((value, part) => value?.[part], content)))
    .map(([, label]) => label);

  return (
    <>
      {(missing.length > 0 || publicStatus === "empty" || publicStatus === "error") && (
        <div className="flex flex-wrap gap-1.5">
          {missing.map((label) => (
            <Badge key={label} variant="outline" className="border-amber-300 text-amber-900">Missing {label}</Badge>
          ))}
          {publicStatus === "empty" && (
            <Badge variant="outline" className="border-amber-300 text-amber-900">No public {config.publicLabel}</Badge>
          )}
          {publicStatus === "error" && (
            <span className="text-xs text-muted-foreground">Could not check public {config.publicLabel}</span>
          )}
        </div>
      )}
      {config.links?.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
          {config.links.map(({ label, to }) => (
            <Link key={to} to={to} className="rounded-sm text-sm font-medium text-teal-800 underline underline-offset-2 hover:text-teal-950">
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
