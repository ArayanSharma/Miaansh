import TestimonialCarousel from "@/features/testimonials/components/TestimonialCarousel";
import { useTestimonials } from "@/features/testimonials/hooks/useTestimonials";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import Loader from "@/shared/components/Loader";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";

export default function TestimonialsSection({ content }) {
  const { data, loading, error } = useTestimonials(content);
  return (
    <section className="bg-[#f9fdfc] py-10">
      <Container>
        <SectionHeading content={content} centered />
        {loading && <Loader>Loading testimonials…</Loader>}
        {error && <ErrorState>Testimonials are temporarily unavailable.</ErrorState>}
        {data && !data.length && <EmptyState>No testimonials are currently available.</EmptyState>}
        {!!data?.length && <TestimonialCarousel testimonials={data} />}
      </Container>
    </section>
  );
}
