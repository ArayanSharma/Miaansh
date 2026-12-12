import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";
import { useServices } from "../hooks/useServices";
import ServicesGrid from "./ServicesGrid";

function ServicesSkeleton() {
  return (
    <div role="status" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">Loading services…</span>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} aria-hidden="true" className="overflow-hidden rounded-[22px] border border-[#e5e7eb] motion-safe:animate-pulse">
          <div className="aspect-[1.65] bg-home-off-white" />
          <div className="space-y-4 p-5">
            <div className="h-5 w-2/3 rounded bg-home-off-white" />
            <div className="h-4 w-5/6 rounded bg-home-off-white" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ServicesGridSection({ content }) {
  const { data, loading, error, retry } = useServices({ all: true });

  return (
    <section className="py-8 lg:py-12">
      <Container>
        <SectionHeading content={content} centered />
        <div className="mt-7 lg:mt-10" aria-busy={loading}>
          {loading && <ServicesSkeleton />}
          {error && (
            <div className="text-center">
              <ErrorState onRetry={retry}>Services are temporarily unavailable.</ErrorState>
            </div>
          )}
          {data && !data.length && <div className="text-center"><EmptyState>No services are currently published.</EmptyState></div>}
          {!!data?.length && <ServicesGrid services={data} />}
        </div>
      </Container>
    </section>
  );
}
