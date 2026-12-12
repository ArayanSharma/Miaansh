import { useState } from "react";

import {
  Link,
  useParams,
  generatePath,
} from "react-router-dom";

import {
  ArrowLeft,
  RefreshCw,
  Pencil,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";

import { LoadingState } from "@/shared/components/LoadingState";

import { ErrorState } from "@/shared/components/ErrorState";

import { ROUTES } from "@/shared/constants/routes.constants";

import { usePageDetails } from "@/features/pages/hooks/usePageDetails";

import { useSections } from "../hooks/useSections";
import { useHomepageContentStatus } from "../hooks/useHomepageContentStatus";
import { HOMEPAGE_SECTIONS } from "../constants/homepageSections";

import { AboutHeroCard } from "../components/AboutSectionCards";
import { ABOUT_SECTIONS } from "../constants/aboutSections";
import { SectionList } from "../components/SectionList";

import { SectionEditDialog } from "../components/SectionEditDialog";

export default function PageSectionsPage() {
  const { id } = useParams();

  const [editor, setEditor] = useState(null);

  const pageDetails = usePageDetails(id);

  const sections = useSections(id);
  const homepage = pageDetails.page?.pageKey === "home";
  const publicStatus = useHomepageContentStatus(sections.sections, homepage);

  if (pageDetails.loading) {
    return <LoadingState />;
  }

  if (pageDetails.error || !pageDetails.page) {
    return (
      <ErrorState
        message={pageDetails.error || "Page not found"}
        onRetry={pageDetails.refetch}
      />
    );
  }

  const page = pageDetails.page;
  const aboutPage = page.pageKey === "about";
  const bannerEditPath = `${generatePath(ROUTES.PAGE_EDIT, { id })}?tab=banner`;
  const openEditor = (sectionId, focusField) => setEditor({ sectionId, focusField });

  const config = homepage ? HOMEPAGE_SECTIONS : aboutPage ? ABOUT_SECTIONS : null;
  const tracked = config
    ? sections.sections.filter((section) => Object.hasOwn(config, section.sectionKey))
    : sections.sections;
  const missingSections = config
    ? Object.entries(config).filter(([key]) => !tracked.some((section) => section.sectionKey === key))
    : [];
  const founder = aboutPage && tracked.find((section) => section.sectionKey === "founder");
  const visibleCount = tracked.filter((item) => item.isVisible).length
    + Number(aboutPage && Boolean(page.banner?.isVisible))
    + Number(Boolean(founder?.isVisible && founder.content?.quote?.trim()));
  const totalCount = aboutPage ? tracked.length + 1 + Number(Boolean(founder)) : tracked.length;

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost">
        <Link to={ROUTES.PAGES}>
          <ArrowLeft className="size-4" />
          Back to Pages
        </Link>
      </Button>

      <PageHeader
        title={homepage ? "Homepage Sections" : `${page.title} Sections`}
        description="Manage page content, visibility and section ordering."
      >
        <Button asChild variant="outline">
          <Link
            to={generatePath(ROUTES.PAGE_EDIT, { id })}
          >
            <Pencil className="size-4" />
            Edit Page
          </Link>
        </Button>

        <Button
          variant="outline"
          disabled={sections.loading || sections.mutating}
          onClick={() => {
            sections.refetch();
            if (aboutPage) pageDetails.refetch();
          }}
        >
          <RefreshCw className="size-4" />
          Refresh
        </Button>
      </PageHeader>

      {page.status !== "published" && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          This page is currently a draft. Its sections will
          not appear on the public website until the page is
          published.
        </div>
      )}

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span>{aboutPage ? `About sections: ${totalCount} of 7` : homepage ? `Homepage sections: ${tracked.length} of 10` : `Total: ${tracked.length}`}</span>

        <span>Visible: {visibleCount}</span>

        <span>
          Hidden: {totalCount - visibleCount}
        </span>
      </div>

      {!sections.loading && !sections.error && missingSections.length > 0 && (
        <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Missing CMS sections: {missingSections.map(([, config]) => config.label).join(", ")}.
        </p>
      )}

      {aboutPage && <AboutHeroCard banner={page.banner} editPath={bannerEditPath} />}

      <SectionList
        state={sections}
        homepage={homepage}
        aboutPage={aboutPage}
        publicStatus={publicStatus}
        onEdit={openEditor}
      />

      {editor && (
        <SectionEditDialog
          key={editor.sectionId}
          sectionId={editor.sectionId}
          focusField={editor.focusField}
          onClose={() => setEditor(null)}
          onSuccess={sections.refetch}
        />
      )}
    </div>
  );
}
