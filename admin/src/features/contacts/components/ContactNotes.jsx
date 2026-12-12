import { LockKeyhole, MessageSquare } from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Textarea } from "@/components/ui/textarea";

import { FormField } from "@/shared/components/FormField";
import { SubmitButton } from "@/shared/components/SubmitButton";

import { formatDateTime } from "@/shared/utils/formatDate";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import {
  contactNoteSchema,
} from "../schemas/contact.schema";

export function ContactNotes({
  notes = [],
  disabled,
  onAddNote,
}) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: zodResolver(contactNoteSchema),

    defaultValues: {
      message: "",
    },
  });

  const submit = async ({ message }) => {
    try {
      await onAddNote(message);
      reset();

    } catch (error) {
      setError("root.server", {
        message: getErrorMessage(error),
      });
    }
  };

  const sortedNotes = [...notes].sort(
    (a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <Card>

      <CardHeader>

        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="size-5" />
          Internal Notes
        </CardTitle>

        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <LockKeyhole className="size-3" />
          Visible only to the admin
        </p>

      </CardHeader>

      <CardContent className="space-y-5">

        <form
          onSubmit={handleSubmit(submit)}
          className="space-y-3"
        >

          <FormField
            label="Add Note"
            htmlFor="contact-note"
            required
            error={errors.message?.message}
          >

            <Textarea
              id="contact-note"
              rows={4}
              maxLength={2000}
              placeholder="Enter follow-up information..."
              disabled={disabled || isSubmitting}
              {...register("message")}
            />

          </FormField>

          {errors.root?.server && (
            <p role="alert" className="text-sm text-red-600">
              {errors.root.server.message}
            </p>
          )}

          <SubmitButton
            loading={isSubmitting}
            disabled={disabled}
          >
            Add Note
          </SubmitButton>

        </form>

        <div className="space-y-3 border-t pt-4">

          {!sortedNotes.length && (
            <p className="text-sm text-muted-foreground">
              No internal notes added yet.
            </p>
          )}

          {sortedNotes.map((note, index) => (
            <div
              key={note._id || index}
              className="space-y-2 rounded-lg border p-4"
            >

              <div className="flex flex-wrap justify-between gap-2">

                <p className="text-sm font-medium">
                  {note.createdBy?.name || "Admin"}
                </p>

                <p className="text-xs text-muted-foreground">
                  {formatDateTime(note.createdAt)}
                </p>

              </div>

              <p className="whitespace-pre-wrap break-words text-sm">
                {note.message}
              </p>

            </div>
          ))}

        </div>

      </CardContent>

    </Card>
  );
}
