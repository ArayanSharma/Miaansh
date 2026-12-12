import { WifiOff, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function SessionError({
  message = "Unable to verify your session.",
  onRetry,
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="space-y-3">
          <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-amber-50">
            <WifiOff className="size-7 text-amber-600" />
          </div>

          <CardTitle>Connection Error</CardTitle>

          <CardDescription>{message}</CardDescription>
        </CardHeader>

        <CardContent>
          <Button onClick={onRetry} className="w-full">
            <RefreshCw className="size-4" />
            Retry Connection
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
