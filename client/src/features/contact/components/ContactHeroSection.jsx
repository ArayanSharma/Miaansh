import { ArrowUpRight } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { Container } from "@/shared/components/common/Container";
import { contactAction } from "../utils/contact";

export default function ContactHeroSection({ banner, title, hasForm }) {
  const [primary, help] = banner.buttons ?? [];
  const image = banner.image || banner.mobileImage;
  return (
    <Container as="section" className="contact-hero grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-8 lg:pt-12 lg:pb-16">
      <div className="min-w-0 lg:pr-[13%]">
        {banner.eyebrow && <p className="home-eyebrow before:mb-4 before:block before:h-1 before:w-11 before:bg-home-medium">{banner.eyebrow}</p>}
        <h1 className="mt-5 text-[clamp(1.95rem,4vw,3.6rem)] leading-[1.3] font-bold tracking-[-0.045em] whitespace-pre-line">{banner.heading || title}</h1>
        {banner.subheading && <p className="home-description mt-6 max-w-[35rem]">{banner.subheading}</p>}
        {primary && (hasForm || !contactAction(primary)) && (
          <a href={primary.href} target={primary.target} rel="noopener noreferrer" onClick={contactAction(primary)}
            className="contact-action mt-9 inline-flex min-h-14 items-center justify-center rounded-full px-12 text-lg font-bold">
            {primary.label}
          </a>
        )}
      </div>
      {image?.url && (
        <div className="relative min-w-0">
          <figure className="relative isolate flex aspect-[.96] max-h-[662px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#0c192b] text-white">
            <OptimizedImage media={image} mobile={banner.mobileImage} sizes="(min-width: 1024px) 635px, 94vw" priority
              alt={image.altText || banner.caption || title} className="absolute inset-0 -z-10 size-full object-cover" />
            {banner.caption && <figcaption className="bg-linear-to-t from-[#0c192b]/95 to-[#0c192b]/65 px-5 py-6 text-xs font-semibold uppercase sm:px-10 sm:py-9 sm:text-sm">{banner.caption}</figcaption>}
          </figure>
          {help && (hasForm || !contactAction(help)) && (
            <a href={help.href} target={help.target} rel="noopener noreferrer" onClick={contactAction(help)}
              className="contact-help site-action relative mx-auto -mt-3 block w-[min(100%,249px)] rounded-[20px] bg-home-off-white p-5 shadow-xl sm:absolute sm:bottom-28 sm:-left-3 lg:-left-[14%]">
              {banner.helpEyebrow && <span className="mb-2 block text-xs font-bold text-home-medium uppercase">{banner.helpEyebrow}</span>}
              <span className="block max-w-44 text-[17px] leading-snug font-bold">{help.label} <ArrowUpRight className="site-action-icon inline size-4" aria-hidden="true" /></span>
            </a>
          )}
        </div>
      )}
    </Container>
  );
}
