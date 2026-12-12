import { Plane, LogOut } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

import { SidebarNavigation } from "./SidebarNavigation";

export function MobileSidebar({
  open,
  onOpenChange,
  onLogout,
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="flex w-72 flex-col gap-0 border-slate-800 bg-slate-900 p-0 text-white [&>button]:text-white"
      >
        <SheetHeader className="shrink-0 border-b border-slate-800 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-teal-700">
              <Plane className="size-5" />
            </div>

            <div>
              <SheetTitle className="text-white">
                Miaansh Aviation
              </SheetTitle>

              <SheetDescription className="text-slate-400">
                Admin CMS
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <SidebarNavigation
            onNavigate={() => onOpenChange(false)}
          />
        </div>

        <div className="shrink-0 border-t border-slate-800 p-3">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-slate-300 hover:bg-slate-800 hover:text-white"
            onClick={() => {
              onOpenChange(false);
              onLogout();
            }}
          >
            <LogOut className="size-5" />
            Logout
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
