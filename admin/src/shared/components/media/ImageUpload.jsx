import { useRef, useState } from "react";

import { CloudUpload, ImageIcon, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { formatFileSize } from "@/shared/utils/formatFileSize";

import { MEDIA_CONFIG } from "@/features/media/constants/media.constants";

import { validateImages } from "@/features/media/utils/validateImage";

export function ImageUpload({
  files = [],
  onChange,
  multiple = true,
  disabled = false,
  maxFiles = MEDIA_CONFIG.MAX_FILES,
  compact = false,
}) {
  const inputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = (selectedFiles) => {
    if (disabled) return;

    const incoming = Array.from(selectedFiles);

    if (!incoming.length) return;

    const nextFiles = multiple
      ? [...files, ...incoming]
      : incoming;

    const uniqueFiles = nextFiles.filter(
      (file, index, array) =>
        array.findIndex(
          (item) =>
            item.name === file.name &&
            item.size === file.size &&
            item.lastModified === file.lastModified
        ) === index
    );

    const validationError = validateImages(
      uniqueFiles,
      multiple ? maxFiles : 1
    );

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    onChange(uniqueFiles);
  };

  const removeFile = (index) => {
    setError("");

    onChange(files.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept={MEDIA_CONFIG.ACCEPT}
        multiple={multiple}
        disabled={disabled}
        className="hidden"
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();

          if (!disabled) setDragging(true);
        }}
        onDragLeave={(event) => {
          if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);

          handleFiles(event.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center gap-3 rounded-xl border-2 border-dashed text-center transition-colors",
          compact ? "p-3 sm:flex-row sm:justify-between" : "p-8",
          dragging
            ? "border-teal-600 bg-teal-50"
            : "border-slate-300",
          disabled && "opacity-60"
        )}
      >
        <CloudUpload className={cn("shrink-0 text-teal-700", compact ? "size-6" : "size-10")} aria-hidden="true" />

        <p className="font-medium">
          Drag and drop {multiple ? "images" : "an image"} here
        </p>

        <p className="text-xs text-muted-foreground">
          JPEG, PNG, WebP, AVIF — Max 5 MB per image
        </p>

        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
        >
          Browse Files
        </Button>

        {!compact && (
          <p className="text-xs text-muted-foreground">
            Maximum {multiple ? maxFiles : 1} image(s)
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {files.map((file, index) => (
        <div
          key={`${file.name}-${file.lastModified}-${index}`}
          className="flex items-center gap-3 rounded-lg border p-3"
        >
          <ImageIcon className="size-6 shrink-0 text-slate-500" />

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">
              {file.name}
            </p>

            <p className="text-xs text-muted-foreground">
              {formatFileSize(file.size)}
            </p>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label={`Remove ${file.name}`}
            onClick={() => removeFile(index)}
          >
            <X className="size-4" />
          </Button>
        </div>
      ))}
    </div>
  );
}
