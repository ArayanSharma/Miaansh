import { Fragment } from "react";
import { FounderMessageCard } from "./AboutSectionCards";
import { ABOUT_SECTIONS } from "../constants/aboutSections";
import { Layers } from "lucide-react";

import { SectionCard } from "./SectionCard";
import { HOMEPAGE_SECTIONS } from "../constants/homepageSections";

import { LoadingState } from "@/shared/components/LoadingState";

import { ErrorState } from "@/shared/components/ErrorState";

import { EmptyState } from "@/shared/components/EmptyState";

export function SectionList({ state, onEdit, homepage = false, aboutPage = false, publicStatus }) {
  if (state.loading) {
    return <LoadingState message="Loading sections..." />;
  }

  if (state.error) {
    return (
      <ErrorState
        message={state.error}
        onRetry={state.refetch}
      />
    );
  }

  if (!state.sections.length) {
    return (
      <EmptyState
        icon={Layers}
        title="No sections found"
        description="Run the backend section seed if required."
      />
    );
  }

  const config = homepage ? HOMEPAGE_SECTIONS : aboutPage ? ABOUT_SECTIONS : null;

  return (
    <div className="space-y-3">
      {state.sections.map((section, index) => (
        <Fragment key={section._id}>
          <SectionCard
            section={section}
            index={index}
            total={state.sections.length}
            disabled={state.mutating || state.loading}
            onEdit={onEdit}
            sectionConfig={config && Object.hasOwn(config, section.sectionKey) ? config[section.sectionKey] : undefined}
            additionalLabel={aboutPage ? "Legacy About record" : homepage ? "Additional section" : undefined}
            publicStatus={publicStatus?.[section.sectionKey]}
            onVisibilityChange={state.updateVisibility}
            onReorder={state.reorder}
          />
          {aboutPage && section.sectionKey === "founder" && (
            <FounderMessageCard section={section} disabled={state.mutating} onEdit={onEdit} />
          )}
        </Fragment>
      ))}
    </div>
  );
}
