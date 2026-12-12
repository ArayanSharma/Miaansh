import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { SearchInput } from "@/shared/components/SearchInput";
import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  ENQUIRY_STATUS_OPTIONS,
  ENQUIRY_SOURCE_OPTIONS,
  ENQUIRY_READ_OPTIONS,
  ENQUIRY_ARCHIVE_OPTIONS,
  ENQUIRY_SORT_OPTIONS,
} from "../constants/enquiry.constants";

export function EnquiryFilters({
  filters,
  services = [],
  onChange,
  onReset,
  disabled,
}) {
  return (
    <div className="space-y-4 rounded-lg border p-4">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={filters.search}
          onChange={(value) => onChange("search", value)}
          placeholder="Search customer or reference..."
          disabled={disabled}
        />

        <FilterSelect
          value={filters.status}
          onChange={(value) => onChange("status", value)}
          options={[
            { label: "All Status", value: "all" },
            ...ENQUIRY_STATUS_OPTIONS,
          ]}
          disabled={disabled}
        />

        <FilterSelect
          value={filters.service}
          onChange={(value) => onChange("service", value)}
          options={[
            { label: "All Services", value: "all" },
            ...services.map((service) => ({
              label: service.title,
              value: service._id,
            })),
          ]}
          disabled={disabled}
        />

        <FilterSelect
          value={filters.source}
          onChange={(value) => onChange("source", value)}
          options={ENQUIRY_SOURCE_OPTIONS}
          disabled={disabled}
        />

        <FilterSelect
          value={filters.isRead}
          onChange={(value) => onChange("isRead", value)}
          options={ENQUIRY_READ_OPTIONS}
          disabled={disabled}
        />

        <FilterSelect
          value={filters.isArchived}
          onChange={(value) =>
            onChange("isArchived", value)
          }
          options={ENQUIRY_ARCHIVE_OPTIONS}
          disabled={disabled}
        />

        <FilterSelect
          value={filters.sort}
          onChange={(value) => onChange("sort", value)}
          options={ENQUIRY_SORT_OPTIONS}
          disabled={disabled}
        />
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-2">
          <Label htmlFor="from-date">From Date</Label>

          <Input
            id="from-date"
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
          <Label htmlFor="to-date">To Date</Label>

          <Input
            id="to-date"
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
