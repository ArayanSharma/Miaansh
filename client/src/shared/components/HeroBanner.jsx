import CTAButton from "./CTAButton";
import OptimizedImage from "./OptimizedImage";
import { Container } from "./common/Container";

export default function HeroBanner({ banner, title, serviceLayout = false, renderButton }) {
  const image = banner.image || banner.mobileImage;
  return (
    <section className={serviceLayout ? "py-3" : "pb-5"}>
      <Container className={serviceLayout ? "[--container-max-width:1340px]" : "[--container-max-width:1320px]"}>
        <div className={`home-dark relative isolate flex flex-col items-center justify-center overflow-hidden rounded-[26px] px-5 text-center sm:px-12 ${serviceLayout ? "min-h-[21rem] py-10 lg:min-h-[24rem]" : "min-h-[24rem] py-12 lg:min-h-[29rem]"}`}>
          <OptimizedImage media={image} mobile={banner.mobileImage} sizes={serviceLayout ? "(min-width: 1440px) 1340px, 95vw" : "(min-width: 1440px) 1320px, 95vw"} priority className="absolute inset-0 -z-20 size-full object-cover" />
          {image?.url && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#071522]/65" />}
          <h1 className="site-hero-copy max-w-[42rem] text-[clamp(2rem,3.3vw,3rem)] leading-[1.23] font-bold tracking-tight whitespace-pre-line">
            {banner.heading || title}
          </h1>
          {banner.subheading && <p className={`mt-6 text-base leading-snug whitespace-pre-line lg:text-lg ${serviceLayout ? "max-w-[41rem]" : "max-w-[63rem]"}`}>{banner.subheading}</p>}
          {!!banner.buttons?.length && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {banner.buttons.map((button, index) => renderButton ? renderButton(button, index) : (
                <CTAButton key={index} button={button} variant={serviceLayout && (!button.variant || button.variant === "primary") ? "white" : button.variant} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
