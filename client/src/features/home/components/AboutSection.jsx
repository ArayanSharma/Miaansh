import { createElement } from "react";
import CTAButton from "@/shared/components/CTAButton";
import RevealImage from "@/shared/components/RevealImage";
import Paragraphs from "@/shared/components/Paragraphs";
import { Container } from "@/shared/components/common/Container";
import { getFeatureIcon } from "@/shared/constants/featureIcons";

export default function AboutSection({ content }) {
  const image = content.image || content.secondaryImage || content.images?.[0];

  return (
    <section className="home-dark py-9 lg:py-7">
      <Container>
        <div className={`grid items-start gap-7 lg:gap-[60px] ${image?.url ? "lg:grid-cols-[0.45fr_0.55fr]" : ""}`}>
          <RevealImage media={image} sizes="(min-width: 1024px) 535px, 94vw" frameClassName="aspect-square w-full rounded-[29px] sm:aspect-[1.15] lg:aspect-[0.97]" className="size-full object-cover" />
          <div className="lg:pt-4">
            {content.subheading && <p className="home-eyebrow mb-3">{content.subheading}</p>}
            {content.heading && <h2 className="home-heading lg:leading-[1.29]">{content.heading}</h2>}
            <Paragraphs text={content.description} className="home-description mt-6 space-y-4 lg:mt-8" />
            {!!content.buttons?.length && (
              <div className="mt-7 flex flex-wrap gap-3">
                {content.buttons.map((button, index) => <CTAButton key={index} button={button} />)}
              </div>
            )}
          </div>
        </div>
        {!!content.highlights?.length && (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.highlights.map((highlight, index) => {
              const title = typeof highlight === "string" ? highlight : highlight.title;
              const Icon = getFeatureIcon(highlight.icon);
              return (
                <li key={index} className="flex min-h-[78px] items-center gap-3 rounded-[14px] bg-home-cyan px-5 py-4 font-semibold text-[#102032]">
                  {Icon && createElement(Icon, { "aria-hidden": true, className: "size-6 shrink-0 text-home-medium" })}
                  {title}
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </section>
  );
}
