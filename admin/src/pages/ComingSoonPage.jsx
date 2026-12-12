import { Construction } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export default function ComingSoonPage({ title }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          {title}
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Miaansh Aviation CMS
        </p>
      </header>

      <Card>
        <CardContent className="flex min-h-80 flex-col items-center justify-center gap-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-teal-50">
            <Construction className="size-8 text-teal-700" />
          </div>

          <h2 className="text-lg font-semibold">
            {title} — Coming Soon
          </h2>

          <p className="max-w-sm text-sm text-muted-foreground">
            This module is currently under development.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
