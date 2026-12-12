import { Plane, LogOut } from "lucide-react";

import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { ROUTES } from "@/shared/constants/routes.constants";

import { SidebarNavigation } from "./SidebarNavigation";

export function AdminSidebar({ collapsed, onLogout }) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col bg-slate-900 text-white transition-[width] duration-200 lg:flex",

        collapsed ? "w-[76px]" : "w-64"
      )}
    >
      {/* Branding */}
      <Link
        to={ROUTES.DASHBOARD}
        aria-label="Miaansh Aviation Dashboard"
        className={cn(
          "flex h-16 shrink-0 items-center gap-3 border-b border-slate-800 px-4",

          collapsed && "justify-center px-2"
        )}
      >
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-700">
          <Plane className="size-5" />
        </div>

        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              Miaansh Aviation
            </p>

            <p className="text-xs text-slate-400">
              Admin CMS
            </p>
          </div>
        )}
      </Link>

      {/* Navigation */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <SidebarNavigation collapsed={collapsed} />
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-slate-800 p-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              onClick={onLogout}
              aria-label="Logout"
              className={cn(
                "w-full justify-start gap-3 text-slate-300 hover:bg-slate-800 hover:text-white",

                collapsed && "justify-center px-0"
              )}
            >
              <LogOut className="size-5" />

              {!collapsed && "Logout"}
            </Button>
          </TooltipTrigger>

          {collapsed && (
            <TooltipContent side="right">
              Logout
            </TooltipContent>
          )}
        </Tooltip>

        {!collapsed && (
          <p className="mt-3 text-center text-[11px] text-slate-500">
            Miaansh Aviation CMS
          </p>
        )}
      </div>
    </aside>
  );
}
