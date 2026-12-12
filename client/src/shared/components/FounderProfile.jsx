import { Compass } from "lucide-react";
import OptimizedImage from "./OptimizedImage";
import Paragraphs from "./Paragraphs";
import { Container } from "./common/Container";

export default function FounderProfile({ content, variant = "dark" }) {
  const light = variant === "light";
  const hasPortrait = Boolean(content.image?.url);
  return (
    <section className={light ? "py-9 lg:py-14" : "home-dark py-12"}>
      <Container className={`grid items-center gap-9 lg:gap-[60px] ${hasPortrait ? "lg:grid-cols-[43fr_57fr]" : ""}`}>
        {hasPortrait && (
          <div className={`relative mx-auto w-full max-w-[512px] px-4 pb-4 before:absolute before:inset-x-0 before:top-3 before:bottom-0 before:rounded-[28px] before:bg-home-medium lg:px-5 lg:pb-5 ${light ? "before:shadow-lg" : ""}`}>
            <OptimizedImage media={content.image} sizes="(min-width: 1024px) 475px, 90vw" className="relative aspect-[0.77] w-full rounded-[27px] object-cover" />
          </div>
        )}
        <div>
          <Compass className={`mb-4 size-9 ${light ? "text-home-medium" : ""}`} aria-hidden="true" strokeWidth={1.75} />
          {content.subheading && <p className="home-eyebrow mb-3">{content.subheading}</p>}
          {content.heading && <h2 className="home-heading whitespace-pre-line lg:leading-[1.29]">{content.heading}</h2>}
          <Paragraphs text={content.biography} className="home-description mt-7 space-y-4" />
          {!light && content.quote && <blockquote className="home-description mt-5 italic">{content.quote}</blockquote>}
          {(content.name || content.designation) && (
            <div className={`mt-9 before:block before:h-[3px] before:w-12 ${light ? "before:mb-6 before:bg-home-medium" : "before:mb-8 before:bg-white"}`}>
              {content.name && <p className="text-3xl font-semibold">{content.name}</p>}
              {content.designation && <p className={`mt-1 ${light ? "text-home-muted" : "text-white"}`}>{content.designation}</p>}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
