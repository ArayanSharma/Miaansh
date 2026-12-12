import { Pause, Play } from "lucide-react";
import CTAButton from "@/shared/components/CTAButton";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { CarouselControls, CarouselProgress } from "@/shared/components/CarouselControls";
import { useSiteCarousel } from "@/shared/hooks/useSiteCarousel";
import { Container } from "@/shared/components/common/Container";

export default function BannerSlider({ slides }) {
  const { attachViewport, onKeyDown, index: selected, paused, setPaused, setInteracting, ...carousel } = useSiteCarousel(undefined, true);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Homepage highlights"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={(event) => {
        if (!event.target.closest("[data-autoplay-toggle]")) setPaused(true);
      }}
      onTouchStart={(event) => {
        if (!event.target.closest("[data-autoplay-toggle]")) setPaused(true);
      }}
    >
      <div ref={attachViewport} className="overflow-hidden bg-home-off-white">
        <div className="flex touch-pan-y">
          {slides.map((slide, index) => {
            const active = selected === index;
            const Heading = active ? "h1" : "p";
            return (
              <div key={slide._id || "section-hero"} inert={!active} aria-hidden={!active} className="min-w-0 flex-[0_0_100%]">
                <Container className="pt-5 pb-5 sm:pt-8">
                  <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr] lg:items-start lg:gap-12">
                    <div>
                      {slide.subheading && <p className="home-eyebrow mb-2">{slide.subheading}</p>}
                      <Heading className="site-hero-copy max-w-[720px] text-[clamp(2.125rem,4.05vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-balance italic">{slide.heading}</Heading>
                    </div>
                    {slide.description && <p className="text-base leading-snug whitespace-pre-line lg:max-w-[420px] lg:justify-self-end lg:pt-2 lg:text-right lg:text-xl">{slide.description}</p>}
                  </div>

                  {slide.desktopImage?.url && (
                    <div className={`relative mx-auto mt-8 max-w-[968px] sm:mt-14 lg:mt-[70px] ${slide.foregroundImage?.url ? "mb-[9%] lg:mb-[52px]" : ""}`}>
                      <div className="aspect-[1.65] overflow-hidden rounded-[26px] sm:aspect-[3]">
                        <OptimizedImage
                          media={slide.desktopImage}
                          mobile={slide.mobileImage}
                          sizes="(min-width: 1024px) 968px, 94vw"
                          priority={index === 0}
                          className="size-full object-cover"
                        />
                      </div>
                      {slide.foregroundImage?.url && (
                        <OptimizedImage
                          media={slide.foregroundImage}
                          alt=""
                          sizes="(min-width: 1024px) 630px, 84vw"
                          priority={index === 0}
                          className="pointer-events-none absolute -bottom-[15%] left-1/2 max-h-[100%] w-[86%] -translate-x-1/2 object-contain sm:w-[66%]"
                        />
                      )}
                    </div>
                  )}

                  {!!slide.buttons?.length && (
                    <div className="mt-1 flex flex-wrap justify-center gap-2">
                      {slide.buttons.map((button, i) => <CTAButton key={i} button={button} />)}
                    </div>
                  )}
                </Container>
              </div>
            );
          })}
        </div>
      </div>
      <div className="bg-white">
        <Container className="py-4">
          {slides.length > 1 ? (
            <CarouselProgress carousel={carousel} label="Hero carousel progress" />
          ) : (
            <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-[#cdd0d0]">
              <div className="h-full w-[27%] rounded-full bg-home-progress" />
            </div>
          )}
          {slides.length > 1 && (
            <div className="mt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                data-autoplay-toggle
                className="grid size-10 place-items-center rounded-full hover:bg-home-off-white"
                aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={17} /> : <Pause size={17} />}
              </button>
              <CarouselControls carousel={{ ...carousel, index: selected }} label="hero slide" />
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
