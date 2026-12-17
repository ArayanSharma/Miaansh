import { SectionFields } from "../SectionFields";
import { TextField } from "../fields/TextField";
import { ImageField } from "../fields/ImageField";

export function FormSectionEditor({ disabled, pageKey, sectionType }) {
  return (
    <div className="space-y-5">
      <SectionFields disabled={disabled} />
      {pageKey === "contact" && (
        <>
          <p className="text-sm text-muted-foreground">The subheading is the form title.</p>
          <TextField name="content.formDescription" label="Form introduction" multiline disabled={disabled} />
          <TextField name="content.panelHeading" label="Image panel heading" disabled={disabled} />
          <TextField name="content.panelDescription" label="Image panel description" multiline disabled={disabled} />
        </>
      )}

      <ImageField
        name="content.image"
        label="Form Section Image"
        disabled={disabled}
      />

      <TextField
        name="content.submitButtonText"
        label="Submit Button Text"
        disabled={disabled}
      />

      {sectionType === "newsletter" ? (
        <TextField name="content.placeholder" label="Email placeholder" disabled={disabled} />
      ) : (
        <TextField name="content.successMessage" label="Success Message" multiline disabled={disabled} />
      )}

      {sectionType === "newsletter" && <p className="text-sm text-muted-foreground">This banner also appears on articles. Leave privacy information blank to pause sign-ups.</p>}
      <TextField
        name="content.privacyText"
        label="Privacy Information"
        multiline
        disabled={disabled}
      />
    </div>
  );
}
