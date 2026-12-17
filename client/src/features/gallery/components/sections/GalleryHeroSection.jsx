import { ArrowDown } from "lucide-react";
import RevealImage from "@/shared/components/RevealImage";
import { Container } from "@/shared/components/common/Container";

function hideFailedImage(event) {
  event.currentTarget.closest(".photo-motion").style.visibility = "hidden";
}

export default function GalleryHeroSection({ banner, title, hasCollection }) {
  const button = banner.buttons?.[0];
  const scroll = button?.href === "/gallery#gallery-grid" || button?.href === `${window.location.pathname}#gallery-grid`;

  return (
    <Container as="section" className="grid items-center gap-8 py-10 [--container-max-width:1300px] lg:has-[figure]:grid-cols-[47fr_53fr] lg:gap-5 lg:py-16">
      <div className="min-w-0 space-y-7 wrap-anywhere lg:space-y-10">
        <h1 className="text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[1.3] font-bold tracking-[-0.045em] whitespace-pre-line">{banner.heading || title}</h1>
        {banner.subheading && <p className="home-description max-w-[33rem]">{banner.subheading}</p>}
        {button && (!scroll || hasCollection) && (
          <a
            href={scroll ? "#gallery-grid" : button.href}
            target={button.target}
            rel="noopener noreferrer"
            onClick={scroll ? (event) => {
              event.preventDefault();
              const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              document.getElementById("gallery-grid")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
            } : undefined}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-home-coral px-6 text-sm font-bold text-white [text-shadow:0_1px_2px_#8b1524] hover:bg-home-teal"
          >
            {button.label}<ArrowDown size={16} aria-hidden="true" />
          </a>
        )}
      </div>
      {banner.image?.url && (
        <figure className="relative overflow-hidden rounded-[clamp(1.25rem,2.2vw,2rem)] bg-[#0c192b] text-white">
          <RevealImage priority onError={hideFailedImage} media={banner.image} mobile={banner.mobileImage} sizes="(min-width: 1024px) 48vw, 94vw" alt={banner.image.altText || title} frameClassName="photo-motion relative aspect-[4/3] w-full"
            className="absolute inset-0 size-full object-cover" />
          <figcaption className="flex min-h-14 items-center py-[4%] pr-[45%] pl-[4%] text-[clamp(.625rem,1.1vw,1rem)] font-semibold wrap-anywhere whitespace-pre-line">{banner.caption}</figcaption>
          {banner.secondaryImage?.url && (
            <RevealImage priority onError={hideFailedImage} media={banner.secondaryImage} sizes="(min-width: 1024px) 20vw, 38vw" alt={banner.secondaryImage.altText || banner.caption || title} frameClassName="photo-motion photo-inset absolute right-[3.5%] bottom-[3%] aspect-[1.42] w-[39.5%] rounded-[clamp(.75rem,1.5vw,1.25rem)] border-4 border-white sm:border-[6px]"
              className="absolute inset-0 size-full object-cover" />
          )}
        </figure>
      )}
    </Container>
  );
}
