import { cn } from "@/lib/utils";

import {
  SETTINGS_GROUPS,
} from "../constants/settings.constants";

export function SettingsNavigation({
  activeGroup,
  onChange,
  disabled,
}) {
  return (
    <nav
      aria-label="Website settings"
      className="flex gap-1 overflow-x-auto rounded-lg border bg-card p-2 lg:flex-col"
    >

      {SETTINGS_GROUPS.map(
        ({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            disabled={disabled}
            aria-current={
              activeGroup === key ? "page" : undefined
            }
            onClick={() => onChange(key)}
            className={cn(
              "flex shrink-0 items-center gap-3 rounded-md px-3 py-3 text-left text-sm transition-colors",
              activeGroup === key
                ? "bg-teal-50 font-medium text-teal-800"
                : "text-muted-foreground hover:bg-muted",
              disabled && "cursor-not-allowed opacity-60"
            )}
          >

            <Icon className="size-4 shrink-0" />

            {label}

          </button>
        )
      )}

    </nav>
  );
}
