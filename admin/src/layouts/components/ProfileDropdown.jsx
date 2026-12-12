import { Link } from "react-router-dom";

import {
  UserRound,
  KeyRound,
  LogOut,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { useAuth } from "@/features/auth/hooks/useAuth";

import { ROUTES } from "@/shared/constants/routes.constants";

import {
  getInitials,
  getAvatarUrl,
} from "@/features/profile/utils/profile.utils";

export function ProfileDropdown({ onLogout }) {
  const { admin } = useAuth();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          aria-label="Admin account menu"
          className="h-auto gap-3 px-2 py-1.5"
        >
          <Avatar className="size-9">
            <AvatarImage
              src={getAvatarUrl(admin?.avatar)}
              alt={admin?.name || "Administrator"}
            />

            <AvatarFallback className="bg-teal-100 font-semibold text-teal-800">
              {getInitials(admin?.name)}
            </AvatarFallback>
          </Avatar>

          <div className="hidden max-w-32 text-left md:block">
            <p className="truncate text-sm font-medium">
              {admin?.name || "Admin"}
            </p>

            <p className="text-xs text-muted-foreground">
              Administrator
            </p>
          </div>

          <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-normal">
          <p className="font-medium">
            {admin?.name || "Admin"}
          </p>

          <p className="truncate text-xs text-muted-foreground">
            {admin?.email}
          </p>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link to={ROUTES.PROFILE}>
            <UserRound className="size-4" />
            My Profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link to={ROUTES.CHANGE_PASSWORD}>
            <KeyRound className="size-4" />
            Change Password
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onSelect={onLogout}
          className="text-red-600 focus:text-red-600"
        >
          <LogOut className="size-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
