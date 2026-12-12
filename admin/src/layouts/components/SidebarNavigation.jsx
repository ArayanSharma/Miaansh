import { NavLink } from "react-router-dom";

import { cn } from "@/lib/utils";

import { NAVIGATION_GROUPS } from "@/shared/constants/navigation.constants";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function SidebarNavigation({
  collapsed = false,
  onNavigate,
}) {
  return (
    <nav
      aria-label="Admin navigation"
      className="space-y-6 px-3 py-4"
    >
      {NAVIGATION_GROUPS.map((group) => (
        <div key={group.title} className="space-y-2">
          {!collapsed && (
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {group.title}
            </p>
          )}

          <div className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;

              const link = (
                <NavLink
                  to={item.path}
                  end={item.end}
                  onClick={onNavigate}
                  aria-label={item.label}
                  className={({ isActive }) =>
                    cn(
                      "flex min-h-10 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",

                      isActive
                        ? "bg-teal-700 text-white"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white",

                      collapsed && "justify-center px-2"
                    )
                  }
                >
                  <Icon className="size-5 shrink-0" />

                  {!collapsed && (
                    <span className="truncate">
                      {item.label}
                    </span>
                  )}
                </NavLink>
              );

              if (collapsed) {
                return (
                  <Tooltip key={item.path}>
                    <TooltipTrigger asChild>
                      {link}
                    </TooltipTrigger>

                    <TooltipContent side="right">
                      {item.label}
                    </TooltipContent>
                  </Tooltip>
                );
              }

              return <div key={item.path}>{link}</div>;
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
