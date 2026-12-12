import { Plane, ShieldCheck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function WelcomeBanner({ adminName }) {
  return (
    <Card className="relative overflow-hidden border-0 bg-[#0f292e] text-white shadow-sm">
      <CardContent className="relative flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-teal-300">
            <ShieldCheck className="size-4" />
            Administrator Workspace
          </div>

          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Welcome back, {adminName || "Admin"}
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-white/70">
            Manage your website content, aviation services,
            media and customer enquiries from one
            centralized workspace.
          </p>
        </div>

        <Plane
          aria-hidden="true"
          className="hidden size-28 shrink-0 rotate-[-15deg] text-white/15 md:block"
        />
      </CardContent>
    </Card>
  );
}
