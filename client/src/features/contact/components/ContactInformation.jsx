import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/shared/components/SectionHeading";
import RevealImage from "@/shared/components/RevealImage";
import { Container } from "@/shared/components/common/Container";
import ContactInfoCard from "./ContactInfoCard";

export default function ContactInformation({ content, office, hasForm }) {
  const cards = [
    { heading: "Our Office", icon: MapPin, description: office.name, value: office.address, action: "Get Directions", href: office.directions, external: true },
    { heading: "Call Our Team", icon: Phone, description: "Discuss your aviation requirements directly with us.", value: office.phone, action: "Call Now", href: office.call },
    { heading: "Email Us", icon: Mail, description: "Share your enquiries and business requirements.", value: office.email, action: "Send an Email", href: office.mail },
    { heading: "Business Hours", icon: CalendarDays, description: "Connect with our team during business hours.", value: office.hours, action: "Speak with Our Team", href: hasForm ? "#contact-enquiry" : undefined },
  ];

  return (
    <section className="home-dark py-10">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-[47rem]"><SectionHeading content={content} /></div>
          <RevealImage media={content.image} sizes="(min-width: 1024px) 390px, 94vw" alt={content.image?.altText || "Helicopter in a hangar"}
            frameClassName="photo-motion relative aspect-[2.04] w-full rounded-[20px] lg:w-[30%]"
            className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => <ContactInfoCard key={card.heading} {...card} />)}
        </div>
      </Container>
    </section>
  );
}
