import CTAButton from "@/shared/components/CTAButton";
import OptimizedImage from "@/shared/components/OptimizedImage";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";

export default function CTABanner({ content, wide = false, getButtonHandler }) {
  return (
    <section className="py-9 lg:py-14">
      <Container className={wide ? "[--container-max-width:1340px]" : undefined}>
        <div className="home-dark relative isolate flex min-h-[22rem] flex-col justify-center overflow-hidden rounded-[24px] px-6 py-10 sm:px-12 lg:min-h-[26rem] lg:px-[6.5%]">
          <OptimizedImage media={content.backgroundImage} sizes={wide ? "(min-width: 1440px) 1340px, 94vw" : "(min-width: 1440px) 1250px, 94vw"} className="absolute inset-0 -z-20 size-full object-cover object-center" />
          {content.backgroundImage?.url && <div className="absolute inset-0 -z-10 bg-[#071522]/65" aria-hidden="true" />}
          <div className={wide ? "max-w-[51rem]" : "max-w-[44rem]"}>
            <SectionHeading content={content} />
            {!!content.buttons?.length && (
              <div className="mt-8 flex flex-wrap gap-4">
                {content.buttons.map((button, index) => (
                  <CTAButton key={index} onClick={getButtonHandler?.(button)} button={button} variant={button.variant === "primary" ? "white" : button.variant} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
