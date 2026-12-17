import { ArrowUpRight, Camera, MessageCircle, SquarePlay } from "lucide-react";
import { Container } from "@/shared/components/common/Container";
import RevealImage from "@/shared/components/RevealImage";
import SectionHeading from "@/shared/components/SectionHeading";
import { secureUrl } from "../utils/contact";

export default function SocialConnectSection({ content, settings }) {
  const social = settings?.social ?? {};
  const phone = settings?.contact?.whatsapp?.replace(/^\+/, "");
  const whatsapp = /^[1-9]\d{7,14}$/.test(phone || "") ? `https://wa.me/${phone}` : undefined;
  const profiles = [
    ["Instagram", social.instagram, <Camera key="instagram" size={20} />],
    ["Facebook", social.facebook, "f"],
    ["LinkedIn", social.linkedin, "in"],
    ["YouTube", social.youtube, <SquarePlay key="youtube" size={20} />],
    ["X", social.x, "X"],
    ["WhatsApp", whatsapp, <MessageCircle key="whatsapp" size={20} />],
  ];

  return (
    <Container as="section" className="mt-10">
      <div className="home-dark rounded-[28px] p-5 sm:p-10">
        <SectionHeading content={content} />
        <div className={`mt-8 grid gap-6 ${content.image?.url ? "lg:grid-cols-[1fr_2fr]" : ""}`}>
          <RevealImage media={content.image} alt={content.image?.altText || "Miaansh Aviation helicopter"}
            sizes="(min-width: 1024px) 400px, 94vw" frameClassName="photo-motion relative h-60 w-full rounded-[20px] lg:h-full"
            className="absolute inset-0 size-full object-cover" />
          <ul className="grid gap-4 text-home-heading sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map(([name, url, icon]) => {
              const href = secureUrl(url);
              const Element = href ? "a" : "div";
              return (
                <li key={name}>
                  <Element href={href} target={href ? "_blank" : undefined} rel={href ? "noopener noreferrer" : undefined}
                    className="contact-profile group flex h-full flex-col justify-between gap-3 rounded-2xl bg-white p-5 sm:min-h-40">
                    <span aria-hidden="true" className="self-center text-xl font-bold text-home-medium">{icon}</span>
                    <h3 className="text-xl font-bold">{name}</h3>
                    {href ? (
                      <span className="flex items-center justify-between font-semibold text-[#c9283b] group-hover:text-home-teal">
                        Connect <ArrowUpRight size={19} aria-hidden="true" />
                      </span>
                    ) : <span className="text-sm text-home-muted">Currently unavailable</span>}
                  </Element>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Container>
  );
}
