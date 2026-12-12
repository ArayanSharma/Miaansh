import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { APP_CONFIG } from "@/shared/constants/app.constants";
import { usePageContent } from "@/features/cms/hooks/usePageContent";
import SectionRenderer from "@/features/cms/components/SectionRenderer";
import SEO from "@/shared/components/SEO";
import Loader from "@/shared/components/Loader";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import { Container } from "@/shared/components/common/Container";

export default function HomePage() {
  const { data: page, loading, error, retry } = usePageContent("home");
  const { hash } = useLocation();
  const sections = page?.sections?.filter((section) => section.isVisible !== false) ?? [];

  useEffect(() => {
    if (page && hash === "#charter-enquiry") document.getElementById("charter-enquiry")?.scrollIntoView();
  }, [page, hash]);

  return (
    <main className="homepage">
      {page && <SEO page={page} />}
      {!sections.some((section) => section.type === "hero") && <h1 className="sr-only">{page?.title || APP_CONFIG.NAME}</h1>}
      {loading && <Container className="py-12"><Loader>Loading homepage…</Loader></Container>}
      {error && <Container className="py-12"><ErrorState onRetry={retry}>The homepage is currently unavailable.</ErrorState></Container>}
      {page && !sections.length && <Container className="py-12"><EmptyState>No homepage sections are currently published.</EmptyState></Container>}
      <SectionRenderer page={page} sections={sections} />
    </main>
  );
}
