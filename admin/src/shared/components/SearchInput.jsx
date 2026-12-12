import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SearchInput({
  value = "",
  onChange,
  placeholder = "Search...",
  disabled = false,
  className = "",
}) {
  return (
    <div className={`relative w-full sm:max-w-sm ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={placeholder}
        className="pl-9 pr-10 [&::-webkit-search-cancel-button]:hidden"
      />

      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-0 top-0 h-full"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
