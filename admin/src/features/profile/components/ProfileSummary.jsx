import { ShieldCheck } from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";

import { formatDateTime } from
  "@/shared/utils/formatDate";

import {
  getInitials,
  getAvatarUrl,
} from "../utils/profile.utils";

export function ProfileSummary({ admin }) {
  return (
    <Card>
      <CardContent className="space-y-5">

        <div className="flex flex-col items-center gap-4 sm:flex-row">

          <Avatar className="size-20">

            <AvatarImage
              src={getAvatarUrl(admin.avatar)}
              alt={admin.name}
            />

            <AvatarFallback className="bg-teal-100 text-2xl text-teal-800">
              {getInitials(admin.name)}
            </AvatarFallback>

          </Avatar>

          <div className="min-w-0 flex-1 space-y-1">

            <h2 className="break-words text-xl font-semibold">
              {admin.name}
            </h2>

            <p className="break-all text-sm text-muted-foreground">
              {admin.email}
            </p>

            <Badge variant="secondary">
              <ShieldCheck className="size-3" />
              Administrator
            </Badge>

          </div>

        </div>

        <div className="grid gap-4 border-t pt-4 sm:grid-cols-2">

          <div>
            <p className="text-sm text-muted-foreground">
              Account Status
            </p>

            <p className="font-medium">
              {admin.isActive === false
                ? "Inactive"
                : "Active"}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Last Login
            </p>

            <p className="text-sm font-medium">
              {admin.lastLogin
                ? formatDateTime(admin.lastLogin)
                : "Not available"}
            </p>
          </div>

        </div>

      </CardContent>
    </Card>
  );
}
