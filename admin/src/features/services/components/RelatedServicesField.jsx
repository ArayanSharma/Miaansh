import { useCallback, useState } from "react";

import { Controller, useFormContext } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

import { SearchInput } from "@/shared/components/SearchInput";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";

import { useFetch } from "@/shared/hooks/useFetch";
import { useDebounce } from "@/shared/hooks/useDebounce";

import { serviceApi } from "../api/serviceApi";

export function RelatedServicesField({
  currentServiceId,
  disabled,
}) {
  const { control } = useFormContext();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search);

  const fetchServices = useCallback(
    (signal) =>
      serviceApi.getAll(
        {
          search: debouncedSearch,
          page,
          limit: 20,
        },
        signal
      ),
    [debouncedSearch, page]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchServices);

  const services = (data?.items || []).filter(
    (service) => service._id !== currentServiceId
  );

  return (
    <div className="space-y-4">
      <SearchInput
        value={search}
        disabled={disabled}
        placeholder="Search related services..."
        onChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
      />

      <Controller
        name="relatedServices"
        control={control}
        render={({ field }) => (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {field.value.length}/6 services selected
              </p>

              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={disabled || !field.value.length}
                onClick={() => field.onChange([])}
              >
                Clear Selection
              </Button>
            </div>

            {loading ? (
              <LoadingState />
            ) : error ? (
              <ErrorState
                message={error}
                onRetry={refetch}
              />
            ) : (
              services.map((service) => {
                const checked = field.value.includes(
                  service._id
                );

                return (
                  <label
                    key={service._id}
                    className="flex items-center gap-3 rounded-lg border p-3"
                  >
                    <Checkbox
                      checked={checked}
                      disabled={
                        disabled ||
                        (!checked && field.value.length >= 6)
                      }
                      onCheckedChange={(value) => {
                        field.onChange(
                          value === true
                            ? [...field.value, service._id]
                            : field.value.filter(
                                (id) => id !== service._id
                              )
                        );
                      }}
                    />

                    <div>
                      <p className="font-medium">
                        {service.title}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {service.status}
                      </p>
                    </div>
                  </label>
                );
              })
            )}
          </div>
        )}
      />

      <div className="flex justify-between">
        <Button
          type="button"
          variant="outline"
          disabled={disabled || loading || page <= 1}
          onClick={() => setPage((value) => value - 1)}
        >
          Previous
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={
            disabled ||
            loading ||
            !data?.pagination?.hasNextPage
          }
          onClick={() => setPage((value) => value + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
