import { useState, useRef } from "react";

import { Download, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";
import { TablePagination } from "@/shared/components/TablePagination";

import { useNotification } from
  "@/shared/components/notifications/useNotification";

import { getErrorMessage } from
  "@/shared/utils/getErrorMessage";

import { downloadBlob } from
  "@/shared/utils/downloadBlob";

import { contactApi } from "../api/contactApi";

import { useContacts } from "../hooks/useContacts";
import { useContactStats } from "../hooks/useContactStats";

import { ContactStats } from "../components/ContactStats";
import { ContactFilters } from "../components/ContactFilters";
import { ContactTable } from "../components/ContactTable";

export default function ContactsPage() {
  const contacts = useContacts();
  const statsQuery = useContactStats();

  const notification = useNotification();

  const [exporting, setExporting] = useState(false);
  const exportLock = useRef(false);

  const handleRefresh = () => {
    contacts.refetch();
    statsQuery.refetch();
  };

  const handleExport = async () => {
    if (exportLock.current) return;

    exportLock.current = true;
    setExporting(true);

    try {
      const blob = await contactApi.exportCsv(
        contacts.exportFilters
      );

      const date = new Date()
        .toISOString()
        .slice(0, 10);

      downloadBlob(
        blob,
        `contact-messages-${date}.csv`
      );

      notification.success("Contact messages exported");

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
        title="Contact Messages"
        description="Review and manage messages received from the website."
      >

        <div className="flex flex-wrap gap-2">

          <Button
            variant="outline"
            disabled={contacts.loading || exporting}
            onClick={handleRefresh}
          >
            <RefreshCw className="size-4" />
            Refresh
          </Button>

          <Button
            disabled={
              exporting ||
              contacts.loading ||
              contacts.isSearchPending ||
              Boolean(contacts.error) ||
              !contacts.pagination?.total
            }
            onClick={handleExport}
          >
            <Download className="size-4" />

            {exporting
              ? "Exporting..."
              : "Export CSV"}

          </Button>

        </div>

      </PageHeader>

      <ContactStats
        stats={statsQuery.stats}
        loading={statsQuery.loading}
        error={statsQuery.error}
        onRetry={statsQuery.refetch}
      />

      <ContactFilters
        filters={contacts.filters}
        onChange={contacts.changeFilter}
        onReset={contacts.resetFilters}
        disabled={exporting}
      />

      <ContactTable
        items={contacts.items}
        loading={contacts.loading}
        error={contacts.error}
        onRetry={contacts.refetch}
      />

      {contacts.pagination && (
        <TablePagination
          pagination={contacts.pagination}
          onPageChange={contacts.changePage}
          onLimitChange={contacts.changeLimit}
          disabled={
            contacts.loading ||
            contacts.isSearchPending ||
            exporting
          }
        />
      )}

    </div>
  );
}
