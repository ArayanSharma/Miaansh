import { useState } from "react";

import { PageHeader } from "@/shared/components/PageHeader";

import { TablePagination } from "@/shared/components/TablePagination";

import { usePages } from "../hooks/usePages";

import { PageFilters } from "../components/PageFilters";
import { PageTable } from "../components/PageTable";

import { PageStatusDialog } from "../components/PageStatusDialog";

export default function PagesPage() {
  const pages = usePages();

  const [statusPage, setStatusPage] = useState(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pages Management"
        description="Manage website pages, banners, navigation and SEO settings."
      />

      <PageFilters pages={pages} />

      <PageTable
        pages={pages}
        onStatusChange={setStatusPage}
      />

      {!pages.error && (
        <TablePagination
          pagination={pages.pagination}
          onPageChange={pages.changePage}
          onLimitChange={pages.changeLimit}
          disabled={pages.loading}
        />
      )}

      {statusPage && (
        <PageStatusDialog
          key={statusPage._id}
          page={statusPage}
          onClose={() => setStatusPage(null)}
          onSuccess={pages.refetch}
        />
      )}
    </div>
  );
}
