import CTAButton from "@/shared/components/CTAButton";
import FeatureCard from "@/shared/components/FeatureCard";
import OptimizedImage from "@/shared/components/OptimizedImage";
import Paragraphs from "@/shared/components/Paragraphs";
import { Container } from "@/shared/components/common/Container";

export default function CompanyOverviewSection({ content }) {
  const image = content.image || content.secondaryImage || content.images?.[0];
  return (
    <section className="py-9 lg:py-14">
      <Container className={`grid items-center gap-8 lg:gap-12 ${image?.url ? "lg:grid-cols-[43fr_53fr]" : ""}`}>
        <OptimizedImage media={image} sizes="(min-width: 1024px) 535px, 94vw" className="aspect-[1.15] w-full rounded-[28px] object-cover lg:aspect-[0.865]" />
        <div>
          {content.subheading && <p className="home-eyebrow mb-3">{content.subheading}</p>}
          {content.heading && <h2 className="home-heading lg:leading-[1.25]">{content.heading}</h2>}
          <Paragraphs text={content.description} className="home-description mt-6 space-y-5 lg:mt-8" />
          {!!content.highlights?.length && (
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-6">
              {content.highlights.map((item, index) => (
                <FeatureCard key={index} item={typeof item === "string" ? { title: item } : item} variant="highlight" />
              ))}
            </ul>
          )}
          {!!content.buttons?.length && (
            <div className="mt-6 flex flex-wrap gap-3">
              {content.buttons.map((button, index) => <CTAButton key={index} button={button} />)}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
