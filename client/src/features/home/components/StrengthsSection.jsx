import { Container } from "@/shared/components/common/Container";
import FeatureCard from "@/shared/components/FeatureCard";
import SectionHeading from "@/shared/components/SectionHeading";
import RevealImage from "@/shared/components/RevealImage";

export default function StrengthsSection({ content }) {
  const hasImage = Boolean(content.image?.url);
  return (
    <section className="bg-white py-10 lg:py-7">
      <Container>
        <SectionHeading content={content} />
        <div className={`mt-9 grid gap-6 ${hasImage ? "lg:grid-cols-[0.32fr_0.68fr]" : ""}`}>
          {hasImage && (
            <RevealImage media={content.image} sizes="(min-width: 1024px) 395px, 94vw" frameClassName="relative min-h-[260px] rounded-[28px] lg:min-h-[480px]" className="absolute inset-0 size-full object-cover" />
          )}
          {!!content.items?.length && (
            <ul className="grid auto-rows-fr gap-3.5 sm:grid-cols-2 lg:gap-x-5">
              {content.items.map((item, index) => <FeatureCard key={index} item={item} />)}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
