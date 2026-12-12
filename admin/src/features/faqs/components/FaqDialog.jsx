import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { FaqForm } from "./FaqForm";

export function FaqDialog({
  open,
  faq,
  services,
  servicesLoading,
  saving,
  onOpenChange,
  onSave,
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!saving) {
          onOpenChange(value);
        }
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-[650px]">
        <DialogHeader>
          <DialogTitle>
            {faq ? "Edit FAQ" : "Add FAQ"}
          </DialogTitle>

          <DialogDescription>
            Manage general and service-specific questions.
          </DialogDescription>
        </DialogHeader>

        {open && (
          <FaqForm
            key={faq?._id || "create"}
            faq={faq}
            services={services}
            servicesLoading={servicesLoading}
            onSave={onSave}
            onCancel={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
