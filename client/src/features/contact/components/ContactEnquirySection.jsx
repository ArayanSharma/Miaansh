import { Container } from "@/shared/components/common/Container";
import SectionHeading from "@/shared/components/SectionHeading";
import RevealImage from "@/shared/components/RevealImage";
import ContactForm from "./ContactForm";

export default function ContactEnquirySection({ content }) {
  return (
    <Container as="section" id="contact-enquiry" tabIndex={-1} className="scroll-mt-4 py-10 outline-none lg:py-16">
      <SectionHeading content={{ heading: content.heading, description: content.description }} />
      <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[43fr_57fr]">
        <div className="site-reveal flex min-w-0 flex-col overflow-hidden rounded-3xl bg-home-medium text-white">
          <RevealImage media={content.image} alt={content.image?.altText || "Private aviation experience"}
            sizes="(min-width: 1024px) 548px, 94vw" frameClassName="photo-motion relative aspect-[1.82] w-full"
            className="absolute inset-0 size-full object-cover" />
          <div className="flex flex-1 flex-col justify-center gap-6 px-6 py-10 lg:gap-12 lg:px-8">
            {content.panelHeading && <h3 className="text-3xl leading-tight font-bold tracking-tight lg:text-4xl">{content.panelHeading}</h3>}
            {content.panelDescription && <p className="leading-snug whitespace-pre-line lg:text-[1.35rem]">{content.panelDescription}</p>}
          </div>
        </div>
        <ContactForm content={content} />
      </div>
    </Container>
  );
}
