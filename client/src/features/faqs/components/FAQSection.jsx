import OptimizedImage from "@/shared/components/OptimizedImage";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import Loader from "@/shared/components/Loader";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";

import { useFAQs } from "../hooks/useFAQs";
import FAQAccordion from "./FAQAccordion";

export default function FAQSection({ content }) {
  const { data, error, loading } = useFAQs(content);

  return (
    <section className="bg-white py-12 lg:py-16">
      <Container className="grid gap-8 lg:grid-cols-[0.405fr_0.595fr] lg:gap-[52px]">
        <div>
          <SectionHeading content={content} />
          <OptimizedImage media={content.image} sizes="(min-width: 1024px) 480px, 94vw" className="mt-7 aspect-[1.55] w-full rounded-[21px] object-cover lg:mt-9" />
        </div>
        <div>
          {loading && <Loader>Loading frequently asked questions…</Loader>}
          {error && <ErrorState>Frequently asked questions are temporarily unavailable.</ErrorState>}
          {data && !data.length && <EmptyState>No frequently asked questions are available.</EmptyState>}
          {!!data?.length && <FAQAccordion key={data[0]._id} items={data} />}
        </div>
      </Container>
    </section>
  );
}
