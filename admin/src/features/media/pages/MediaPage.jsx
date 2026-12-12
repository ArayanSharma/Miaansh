import { useState } from "react";

import { Upload } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";

import { TablePagination } from "@/shared/components/TablePagination";

import { useMedia } from "../hooks/useMedia";

import { MediaFilters } from "../components/MediaFilters";
import { MediaGrid } from "../components/MediaGrid";
import { MediaTable } from "../components/MediaTable";

import { MediaUploadDialog } from "../components/MediaUploadDialog";

import { MediaPreviewDialog } from "../components/MediaPreviewDialog";

import { MediaEditDialog } from "../components/MediaEditDialog";

import { MediaReplaceDialog } from "../components/MediaReplaceDialog";

export default function MediaPage() {
  const media = useMedia();

  const [view, setView] = useState("grid");

  const [uploadOpen, setUploadOpen] = useState(false);

  const [previewItem, setPreviewItem] = useState(null);

  const [editItem, setEditItem] = useState(null);

  const [replaceItem, setReplaceItem] = useState(null);

  const mediaActions = {
    onPreview: setPreviewItem,
    onEdit: setEditItem,
    onReplace: setReplaceItem,
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Media Library"
        description="Upload and manage website media assets."
      >
        <Button onClick={() => setUploadOpen(true)}>
          <Upload className="size-4" />
          Upload Images
        </Button>
      </PageHeader>

      <MediaFilters
        media={media}
        view={view}
        onViewChange={setView}
      />

      {view === "grid" ? (
        <MediaGrid media={media} {...mediaActions} />
      ) : (
        <MediaTable media={media} {...mediaActions} />
      )}

      {!media.error && (
        <TablePagination
          pagination={media.pagination}
          onPageChange={media.changePage}
          onLimitChange={media.changeLimit}
          disabled={media.loading}
        />
      )}

      <MediaUploadDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onSuccess={media.refetch}
      />

      <MediaPreviewDialog
        item={previewItem}
        open={Boolean(previewItem)}
        onOpenChange={(value) => {
          if (!value) setPreviewItem(null);
        }}
      />

      {editItem && (
        <MediaEditDialog
          key={editItem._id}
          item={editItem}
          onClose={() => setEditItem(null)}
          onSuccess={media.refetch}
        />
      )}

      {replaceItem && (
        <MediaReplaceDialog
          key={replaceItem._id}
          item={replaceItem}
          onClose={() => setReplaceItem(null)}
          onSuccess={media.refetch}
        />
      )}
    </div>
  );
}
