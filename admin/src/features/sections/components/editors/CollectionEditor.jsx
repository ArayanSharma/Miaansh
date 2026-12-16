import { RecommendedArticlesField } from "../fields/RecommendedArticlesField";
import { SectionFields } from "../SectionFields";
import { TextField } from "../fields/TextField";
import { BooleanField } from "../fields/BooleanField";
import { ButtonsField } from "../fields/ButtonsField";
import { ImageField } from "../fields/ImageField";

export function CollectionEditor({
  disabled,
  sectionType,
  sectionKey,
  selectedArticles,
}) {
  if (sectionKey === "recommended-blogs") {
    return (
      <div className="space-y-5">
        <SectionFields disabled={disabled} />
        <RecommendedArticlesField selectedArticles={selectedArticles} disabled={disabled} />
      </div>
    );
  }

  if (["blogs-list", "blogs-listing"].includes(sectionKey)) {
    return (
      <div className="space-y-5">
        <TextField name="content.searchHeading" label="Search heading" disabled={disabled} />
        <TextField name="content.searchDescription" label="Search description" multiline disabled={disabled} />
        <SectionFields disabled={disabled} />
      </div>
    );
  }

  if (sectionKey === "featured-blogs") {
    return (
      <div className="space-y-5">
        <SectionFields disabled={disabled} />
        <TextField name="content.limit" label="Maximum featured articles (up to 10 shown)" type="number" disabled={disabled} />
      </div>
    );
  }

  const supportsButtons = [
    "services",
    "gallery",
    "blogs",
  ].includes(sectionType);

  return (
    <div className="space-y-5">
      <SectionFields disabled={disabled} />

      <TextField
        name="content.limit"
        label="Maximum Items to Display"
        type="number"
        disabled={disabled}
      />

      <BooleanField
        name="content.featuredOnly"
        label="Show Featured Items Only"
        description="Display only items marked as featured."
        disabled={disabled}
      />
      {sectionType === "faq" && (
        <ImageField name="content.image" label="FAQ Section Image" disabled={disabled} />
      )}

      {sectionType === "gallery" && (
        <BooleanField
          name="content.showFilters"
          label="Show Category Filters"
          disabled={disabled}
        />
      )}

      {supportsButtons && (
        <ButtonsField disabled={disabled} />
      )}
    </div>
  );
}
