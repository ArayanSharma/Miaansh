import { Container } from "@/shared/components/common/Container";
import SectionHeading from "@/shared/components/SectionHeading";
import Loader from "@/shared/components/Loader";
import ErrorState from "@/shared/components/ErrorState";
import EmptyState from "@/shared/components/EmptyState";
import CTAButton from "@/shared/components/CTAButton";
import { CarouselControls, CarouselProgress } from "@/shared/components/CarouselControls";
import { useSiteCarousel } from "@/shared/hooks/useSiteCarousel";
import { useDirectory } from "@/features/services/hooks/useServices";
import ServiceCard from "@/features/services/components/ServiceCard";

const CAROUSEL_OPTIONS = { align: "start", containScroll: "trimSnaps", duration: 24 };

export default function ServicesSection({ content }) {
  const { data, loading, error, retry } = useDirectory();
  const { attachViewport, onKeyDown, ...carousel } = useSiteCarousel(CAROUSEL_OPTIONS);
  const available = content.featuredOnly ? data?.filter((item) => item.isFeatured) : data;
  const services = available?.slice(0, content.limit ?? 6) ?? [];

  return (
    <section className="services-carousel overflow-x-clip bg-home-cyan py-10 lg:py-7" aria-label="Aviation services carousel" onKeyDown={onKeyDown}>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6 lg:flex-nowrap">
          <SectionHeading content={content} />
          <CarouselControls carousel={carousel} label="services" />
        </div>
        {loading && <Loader>Loading services…</Loader>}
        {error && <ErrorState onRetry={retry}>Services are temporarily unavailable.</ErrorState>}
        {data && !services.length && <EmptyState>No services are currently available.</EmptyState>}

        <div>
          <div ref={attachViewport} className={services.length ? "mt-8 overflow-hidden py-1 lg:mt-11 lg:[margin-inline-end:calc(-1*(100vw-100%)/2)]" : "hidden"}>
            <div className="flex touch-pan-y">
              {services.map((service, index) => (
                <div key={service._id} className="min-w-0 flex-[0_0_88%] pr-4 pb-1 pl-px sm:flex-[0_0_47%] xl:flex-[0_0_30.2%] xl:pr-5">
                  <ServiceCard service={service} index={index} />
                </div>
              ))}
            </div>
          </div>
          {!!services.length && <CarouselProgress carousel={carousel} label="Services carousel progress" className="mt-7" />}
        </div>
        {!!content.buttons?.length && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {content.buttons.map((button, index) => <CTAButton key={index} button={button} />)}
          </div>
        )}
      </Container>
    </section>
  );
}
