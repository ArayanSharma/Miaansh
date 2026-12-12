import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { TestimonialForm } from "./TestimonialForm";

export function TestimonialDialog({
  open,
  testimonial,
  saving,
  onOpenChange,
  onSave,
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!saving) onOpenChange(value);
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {testimonial
              ? "Edit Testimonial"
              : "Add Testimonial"}
          </DialogTitle>

          <DialogDescription>
            Manage genuine customer feedback and website
            testimonials.
          </DialogDescription>
        </DialogHeader>

        {open && (
          <TestimonialForm
            key={testimonial?._id || "create"}
            testimonial={testimonial}
            onSave={onSave}
            onCancel={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
