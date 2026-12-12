import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";

import { AdminBreadcrumb } from "./AdminBreadcrumb";

import { ProfileDropdown } from "./ProfileDropdown";

export function AdminHeader({
  collapsed,
  onToggleSidebar,
  onOpenMobileSidebar,
  onLogout,
}) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b bg-white px-4 sm:px-6">
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Desktop Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={
            collapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
          aria-expanded={!collapsed}
          className="hidden shrink-0 lg:inline-flex"
        >
          {collapsed ? (
            <PanelLeftOpen className="size-5" />
          ) : (
            <PanelLeftClose className="size-5" />
          )}
        </Button>

        {/* Mobile Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="shrink-0 lg:hidden"
        >
          <Menu className="size-5" />
        </Button>

        <Separator
          orientation="vertical"
          className="hidden !h-6 sm:block"
        />

        {/* Breadcrumb */}
        <div className="hidden min-w-0 sm:block">
          <AdminBreadcrumb />
        </div>

        <span className="truncate text-sm font-semibold sm:hidden">
          Admin CMS
        </span>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-3">
        <ProfileDropdown onLogout={onLogout} />
      </div>
    </header>
  );
}
