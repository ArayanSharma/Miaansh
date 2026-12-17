import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { Container } from "@/shared/components/common/Container";
import ErrorState from "@/shared/components/ErrorState";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import ServiceSEO from "../components/ServiceSEO";
import RevealImage from "@/shared/components/RevealImage";
import { getService } from "../api/serviceApi";
import ServiceCard from "../components/ServiceCard";
import { ServiceHeroSection, ServiceCTASection } from "../components/ServiceBanners";
import ServiceOverviewSection, { ServiceBenefitsSection, ServiceHighlights } from "../components/ServiceOverviewSection";
import { ServiceOptionsSection, ServiceProcessSection } from "../components/ServiceOfferings";
import ServiceFAQSection from "../components/ServiceFAQSection";
import "./service-details.css";

function ServiceContent({ service }) {
  const page = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("arrived");
        observer.unobserve(target);
      }
    });
    page.current.querySelectorAll(":scope > section").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const { title, slug, overview, applications, benefits, gallery, relatedServices, cta } = service;
  return (
    <Container ref={page} as="main" className="service-detail space-y-10 bg-white pt-3 pb-16 [--container-max-width:1340px] [overflow-wrap:anywhere]">
      <ServiceSEO service={service} />
      <ServiceHeroSection service={service} />
      {overview?.isVisible && <ServiceOverviewSection content={overview} title={title} highlights={service.highlights} />}
      {!!benefits?.items?.length && <ServiceBenefitsSection content={benefits} />}
      {!!service.options?.items?.length && <ServiceOptionsSection content={service.options} />}
      {!!service.process?.items?.length && <ServiceProcessSection content={service.process} />}
      {!!applications?.items?.length && (
        <section>
          <h2 className="text-3xl font-bold">{applications.heading}</h2>
          <p>{applications.description}</p>
          <ServiceHighlights items={applications.items} />
        </section>
      )}
      {!!gallery?.images?.length && (
        <section>
          <h2 className="mb-6 text-3xl font-bold">{gallery.heading}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.images.map(media => (
              <RevealImage key={media._id} media={media} alt={media.altText || title} sizes="(min-width:1024px) 420px, 94vw"
                frameClassName="photo-motion aspect-video rounded-2xl" className="size-full object-cover" />
            ))}
          </div>
        </section>
      )}
      {!!relatedServices?.length && (
        <section>
          <h2 className="mb-6 text-3xl font-bold">Related Services</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((item, index) => <ServiceCard key={item._id} service={item} index={index} variant="grid" />)}
          </div>
        </section>
      )}
      {cta?.isVisible && cta.heading && <ServiceCTASection content={cta} />}
      {service.faqSettings?.isVisible !== false && <ServiceFAQSection slug={slug} settings={service.faqSettings} />}
    </Container>
  );
}

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const { data, loading, error, retry } = usePublicResource(getService, slug);
  if (loading) return <Container role="status" className="my-6 h-96 rounded-3xl bg-gray-100 motion-safe:animate-pulse"><span className="sr-only">Loading service...</span></Container>;
  if (error?.response?.status === 404) return <NotFoundPage />;
  if (error) return <ErrorState onRetry={retry}>Service details are temporarily unavailable.</ErrorState>;
  return <ServiceContent key={slug} service={data} />;
}
