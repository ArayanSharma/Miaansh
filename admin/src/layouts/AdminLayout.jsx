import { useState } from "react";

import { TooltipProvider } from "@/components/ui/tooltip";

import { useSidebar } from "@/shared/hooks/useSidebar";

import { AdminSidebar } from "./components/AdminSidebar";

import { AdminHeader } from "./components/AdminHeader";

import { MobileSidebar } from "./components/MobileSidebar";

import { LogoutDialog } from "./components/LogoutDialog";
import { RouteOutlet } from "./components/RouteOutlet";

export default function AdminLayout() {
  const {
    collapsed,
    mobileOpen,
    setMobileOpen,
    toggleSidebar,
    openMobileSidebar,
  } = useSidebar();

  const [logoutOpen, setLogoutOpen] = useState(false);

  const openLogoutDialog = () => {
    setLogoutOpen(true);
  };

  return (
    <TooltipProvider delayDuration={150}>
      <div className="flex min-h-dvh bg-slate-50">
        {/* Desktop Sidebar */}
        <AdminSidebar
          collapsed={collapsed}
          onLogout={openLogoutDialog}
        />

        {/* Mobile Sidebar */}
        <MobileSidebar
          open={mobileOpen}
          onOpenChange={setMobileOpen}
          onLogout={openLogoutDialog}
        />

        {/* Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminHeader
            collapsed={collapsed}
            onToggleSidebar={toggleSidebar}
            onOpenMobileSidebar={openMobileSidebar}
            onLogout={openLogoutDialog}
          />

          {/* Dynamic Page Content */}
          <main
            id="main-content"
            className="min-w-0 flex-1 p-4 sm:p-6"
          >
            <RouteOutlet />
          </main>

          {/* Footer */}
          <footer className="border-t bg-white px-4 py-4 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Miaansh Aviation.
            All rights reserved.
          </footer>
        </div>

        {/* Global Logout Dialog */}
        <LogoutDialog
          open={logoutOpen}
          onOpenChange={setLogoutOpen}
        />
      </div>
    </TooltipProvider>
  );
}
