import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { GalleryForm } from "./GalleryForm";

export function GalleryFormDialog({
  open,
  item,
  categories,
  onClose,
  onSave,
}) {
  const [saving, setSaving] = useState(false);

  const handleSave = async (values) => {
    setSaving(true);

    try {
      await onSave(values);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value && !saving) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {item
              ? "Edit Gallery Image"
              : "Add Gallery Image"}
          </DialogTitle>

          <DialogDescription>
            Manage image information and gallery placement.
          </DialogDescription>
        </DialogHeader>

        {open && (
          <GalleryForm
            key={item?._id || "create"}
            item={item}
            categories={categories}
            onSubmit={handleSave}
            onCancel={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
