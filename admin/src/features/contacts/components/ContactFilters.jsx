import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { SearchInput } from "@/shared/components/SearchInput";
import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  CONTACT_STATUS_OPTIONS,
  CONTACT_SOURCE_OPTIONS,
  CONTACT_READ_OPTIONS,
  CONTACT_ARCHIVE_OPTIONS,
  CONTACT_SORT_OPTIONS,
} from "../constants/contact.constants";

export function ContactFilters({
  filters,
  onChange,
  onReset,
  disabled,
}) {
  const filterFields = [
    {
      name: "status",
      options: [
        { label: "All Status", value: "all" },
        ...CONTACT_STATUS_OPTIONS,
      ],
    },
    {
      name: "source",
      options: CONTACT_SOURCE_OPTIONS,
    },
    {
      name: "isRead",
      options: CONTACT_READ_OPTIONS,
    },
    {
      name: "isArchived",
      options: CONTACT_ARCHIVE_OPTIONS,
    },
    {
      name: "sort",
      options: CONTACT_SORT_OPTIONS,
    },
  ];

  return (
    <div className="space-y-4 rounded-lg border p-4">

      <div className="flex flex-wrap items-center gap-3">

        <SearchInput
          value={filters.search}
          onChange={(value) => onChange("search", value)}
          placeholder="Search contact messages..."
          disabled={disabled}
        />

        {filterFields.map(({ name, options }) => (
          <FilterSelect
            key={name}
            value={filters[name]}
            onChange={(value) => onChange(name, value)}
            options={options}
            disabled={disabled}
          />
        ))}

      </div>

      <div className="flex flex-wrap items-end gap-3">

        <div className="space-y-2">

          <Label htmlFor="contact-from-date">
            From Date
          </Label>

          <Input
            id="contact-from-date"
            type="date"
            value={filters.fromDate}
            max={filters.toDate || undefined}
            disabled={disabled}
            onChange={(event) =>
              onChange("fromDate", event.target.value)
            }
          />

        </div>

        <div className="space-y-2">

          <Label htmlFor="contact-to-date">
            To Date
          </Label>

          <Input
            id="contact-to-date"
            type="date"
            value={filters.toDate}
            min={filters.fromDate || undefined}
            disabled={disabled}
            onChange={(event) =>
              onChange("toDate", event.target.value)
            }
          />

        </div>

        <Button
          variant="outline"
          disabled={disabled}
          onClick={onReset}
        >
          <RotateCcw className="size-4" />
          Reset Filters
        </Button>

      </div>

    </div>
  );
}
