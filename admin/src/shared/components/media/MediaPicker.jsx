import { useRef, useState } from "react";

import { CheckCircle2, Upload } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { SearchInput } from "@/shared/components/SearchInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { TablePagination } from "@/shared/components/TablePagination";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";
import { EmptyState } from "@/shared/components/EmptyState";

import { cn } from "@/lib/utils";

import { useMedia } from "@/features/media/hooks/useMedia";

import { MEDIA_CONFIG, MEDIA_FOLDER_FILTERS } from "@/features/media/constants/media.constants";
import { mediaApi } from "@/features/media/api/mediaApi";
import { validateImages } from "@/features/media/utils/validateImage";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { ImageUpload } from "./ImageUpload";

function MediaPickerContent({
  value,
  onSelect,
  onClose,
  multiple,
  maxSelection,
  initialFolder,
  uploading,
  setUploading,
}) {
  const media = useMedia({ initialFolder });

  const [selected, setSelected] = useState(() =>
    Array.isArray(value)
      ? value.filter(Boolean)
      : value
        ? [value]
        : []
  );

  const [files, setFiles] = useState([]);
  const [uploadError, setUploadError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(null);
  const [uploadMessage, setUploadMessage] = useState("");
  const uploadLock = useRef(false);
  const uploadFolder = media.folder === "all" ? MEDIA_CONFIG.DEFAULT_FOLDER : media.folder;
  const uploadLimit = multiple ? Math.min(MEDIA_CONFIG.MAX_FILES, maxSelection - selected.length) : 1;

  const uploadFiles = async () => {
    if (uploadLock.current) return;
    setUploadError("");
    setUploadMessage("");
    const validationError = validateImages(files, uploadLimit);
    if (validationError) {
      setUploadError(validationError);
      return;
    }

    uploadLock.current = true;
    setUploading(true);
    setUploadProgress(null);

    const onProgress = ({ loaded, total }) => {
      if (total) setUploadProgress(Math.round(loaded / total * 100));
    };

    try {
      const metadata = { folder: uploadFolder };
      const uploaded = files.length === 1
        ? [await mediaApi.upload(files[0], metadata, onProgress)]
        : await mediaApi.uploadMultiple(files, metadata, onProgress);
      const ids = uploaded.map((item) => item._id);
      setSelected((previous) => multiple ? [...new Set([...previous, ...ids])] : ids);
      setFiles([]);
      setUploadMessage(ids.length === 1 ? "Image uploaded and selected." : `${ids.length} images uploaded and selected.`);
      media.changeSearch("");
      media.changePage(1);
      media.refetch();
    } catch (error) {
      setUploadError(getErrorMessage(error));
    } finally {
      uploadLock.current = false;
      setUploading(false);
    }
  };

  const toggleSelection = (id) => {
    setSelected((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id);
      }

      if (!multiple) return [id];

      if (previous.length >= maxSelection) {
        return previous;
      }

      return [...previous, id];
    });
  };

  const handleSelect = () => {
    onSelect(
      multiple ? selected : selected[0] || null
    );

    onClose();
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>
          {multiple ? "Select Images" : "Select Image"}
        </DialogTitle>

        <DialogDescription>
          Upload new images or select existing images from the Media Library.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-2">
        {uploadLimit > 0 ? (
          <ImageUpload
            compact
            files={files}
            onChange={(nextFiles) => {
              setFiles(nextFiles);
              setUploadError("");
              setUploadMessage("");
            }}
            multiple={multiple}
            maxFiles={uploadLimit}
            disabled={uploading}
          />
        ) : (
          <p className="text-sm text-muted-foreground">Remove a selection to upload another image.</p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline" onClick={uploadFiles} disabled={!files.length || uploading || files.length > uploadLimit}>
            <Upload className="size-4" aria-hidden="true" />
            {uploading ? "Uploading…" : multiple ? "Upload Images" : "Upload Image"}
          </Button>
          {uploading && (
            <p role="status" className="text-sm text-muted-foreground">
              {uploadProgress === 100 ? "Processing images…" : uploadProgress === null ? "Uploading images…" : `Uploading ${uploadProgress}%`}
            </p>
          )}
          {uploadMessage && <p role="status" className="text-sm text-teal-800">{uploadMessage}</p>}
        </div>
        {uploadError && <p role="alert" className="text-sm text-red-600">{uploadError}</p>}
      </div>

      <div className="flex flex-wrap gap-3">
        <SearchInput
          value={media.search}
          onChange={media.changeSearch}
          placeholder="Search media..."
        />

        <FilterSelect
          value={media.folder}
          onChange={media.changeFolder}
          options={MEDIA_FOLDER_FILTERS}
          disabled={uploading}
          placeholder="All Folders"
        />
      </div>

      {media.loading ? (
        <LoadingState />
      ) : media.error ? (
        <ErrorState
          message={media.error}
          onRetry={media.refetch}
        />
      ) : !media.items.length ? (
        <EmptyState title="No images found" />
      ) : (
        <div className="grid max-h-[45dvh] grid-cols-2 gap-3 overflow-y-auto p-1 sm:grid-cols-3 lg:grid-cols-4">
          {media.items.map((item) => {
            const isSelected = selected.includes(item._id);

            return (
              <button
                key={item._id}
                type="button"
                aria-pressed={isSelected}
                disabled={uploading}
                aria-label={`Select ${item.originalName}`}
                onClick={() => toggleSelection(item._id)}
                className={cn(
                  "relative overflow-hidden rounded-lg border-2 text-left",
                  isSelected
                    ? "border-teal-600"
                    : "border-transparent hover:border-slate-300"
                )}
              >
                <img
                  src={item.url}
                  alt={item.altText || item.originalName}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />

                {isSelected && (
                  <CheckCircle2 className="absolute right-2 top-2 size-6 rounded-full bg-white text-teal-700" />
                )}

                <p className="truncate bg-slate-50 p-2 text-xs">
                  {item.title || item.originalName}
                </p>
              </button>
            );
          })}
        </div>
      )}

      <TablePagination
        pagination={media.pagination}
        onPageChange={media.changePage}
        onLimitChange={media.changeLimit}
        disabled={media.loading}
      />

      <DialogFooter>
        <p className="mr-auto self-center text-sm text-muted-foreground">
          {selected.length} selected
          {multiple && ` / ${maxSelection}`}
        </p>

        <Button type="button" variant="outline" disabled={uploading} onClick={onClose}>
          Cancel
        </Button>

        <Button
          type="button"
          onClick={handleSelect}
          disabled={uploading || !selected.length}
        >
          Select {multiple ? "Images" : "Image"}
        </Button>
      </DialogFooter>
    </>
  );
}

export function MediaPicker({
  open,
  onOpenChange,
  value = null,
  onSelect,
  multiple = false,
  maxSelection = 10,
  initialFolder = "all",
}) {
  const [uploading, setUploading] = useState(false);

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => {
      if (!uploading) onOpenChange(nextOpen);
    }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-5xl" showCloseButton={!uploading}>
        {open && (
          <MediaPickerContent
            value={value}
            onSelect={onSelect}
            onClose={() => onOpenChange(false)}
            multiple={multiple}
            maxSelection={maxSelection}
            initialFolder={initialFolder}
            uploading={uploading}
            setUploading={setUploading}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
