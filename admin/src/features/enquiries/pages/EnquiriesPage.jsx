import { useState, useRef } from "react";

import { Download, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";
import { ErrorState } from "@/shared/components/ErrorState";
import { TablePagination } from "@/shared/components/TablePagination";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { downloadBlob } from "@/shared/utils/downloadBlob";

import { useFaqServices } from "@/features/faqs/hooks/useFaqServices";

import { enquiryApi } from "../api/enquiryApi";

import { useEnquiries } from "../hooks/useEnquiries";
import { useEnquiryStats } from "../hooks/useEnquiryStats";

import { EnquiryStats } from "../components/EnquiryStats";
import { EnquiryFilters } from "../components/EnquiryFilters";
import { EnquiryTable } from "../components/EnquiryTable";

export default function EnquiriesPage() {
  const enquiries = useEnquiries();
  const statsQuery = useEnquiryStats();
  const serviceQuery = useFaqServices();

  const notification = useNotification();

  const [exporting, setExporting] = useState(false);
  const exportLock = useRef(false);

  const handleRefresh = () => {
    enquiries.refetch();
    statsQuery.refetch();
  };

  const handleExport = async () => {
    if (exportLock.current) return;

    exportLock.current = true;
    setExporting(true);

    try {
      const blob = await enquiryApi.exportCsv(
        enquiries.exportFilters
      );

      const date = new Date().toISOString().slice(0, 10);

      downloadBlob(blob, `charter-enquiries-${date}.csv`);

      notification.success("Enquiries exported");
    } catch (error) {
      notification.error(getErrorMessage(error));
    } finally {
      exportLock.current = false;
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Charter Enquiries"
        description="Manage customer charter requests and follow-ups."
      >
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={enquiries.loading}
          >
            <RefreshCw className="size-4" />
            Refresh
          </Button>

          <Button
            onClick={handleExport}
            disabled={
              exporting ||
              enquiries.loading ||
              Boolean(enquiries.error) ||
              !enquiries.pagination?.total
            }
          >
            <Download className="size-4" />

            {exporting ? "Exporting..." : "Export CSV"}
          </Button>
        </div>
      </PageHeader>

      <EnquiryStats
        stats={statsQuery.stats}
        loading={statsQuery.loading}
        error={statsQuery.error}
        onRetry={statsQuery.refetch}
      />

      {serviceQuery.error && (
        <ErrorState
          title="Unable to load services"
          message={serviceQuery.error}
          onRetry={serviceQuery.refetch}
        />
      )}

      <EnquiryFilters
        filters={enquiries.filters}
        services={serviceQuery.services}
        onChange={enquiries.changeFilter}
        onReset={enquiries.resetFilters}
        disabled={exporting}
      />

      <EnquiryTable
        items={enquiries.items}
        loading={enquiries.loading}
        error={enquiries.error}
        onRetry={enquiries.refetch}
      />

      {enquiries.pagination && (
        <TablePagination
          pagination={enquiries.pagination}
          onPageChange={enquiries.changePage}
          onLimitChange={enquiries.changeLimit}
          disabled={enquiries.loading || exporting}
        />
      )}
    </div>
  );
}
