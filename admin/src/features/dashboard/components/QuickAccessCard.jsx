import { Link } from "react-router-dom";

import { ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function QuickAccessCard({
  title,
  description,
  icon: Icon,
  path,
}) {
  return (
    <Link
      to={path}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
    >
      <Card className="h-full border-slate-200 bg-white shadow-sm transition-colors duration-200 group-hover:border-teal-600">
        <CardContent className="space-y-4 p-5">
          <div className="flex items-center justify-between">
            <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-700 group-hover:text-white">
              <Icon aria-hidden="true" className="size-6" />
            </div>

            <ArrowUpRight
              aria-hidden="true"
              className="size-5 text-slate-400 transition-colors group-hover:text-teal-700"
            />
          </div>

          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900">
              {title}
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
