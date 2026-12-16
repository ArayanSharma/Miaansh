import { Link } from "react-router-dom";
import { Camera, Mail, MapPin, Phone, SquarePlay } from "lucide-react";

import { ROUTES, getServicePath } from "@/shared/constants/routes.constants";
import SiteLogo from "./SiteLogo";
import { usePrimaryLinks } from "./siteNavigation";

const CHARTER_SERVICES = [
  ["Helicopter Charter Services", "helicopter-charter-services"],
  ["Wedding Helicopter Service", "wedding-helicopter-service"],
  ["Helicopter for Elections", "helicopter-for-elections"],
  ["Private Charters", "private-charters"],
  ["Corporate & Wedding Charters", "corporate-wedding-charters"],
  ["Big Aircraft Charters", "big-aircraft-charters"],
];

const SPECIALISED_SERVICES = [
  ["VVIP Charters", "vvip-charters"],
  ["Helicopter Flower Dropping", "helicopter-flower-dropping"],
  ["Helicopter Joy Rides", "helicopter-joy-rides"],
  ["Helicopter and Aircraft for Aerial Surveys", "helicopter-and-aircraft-for-aerial-surveys"],
];

const FOOTER_LINK_CLASS = "rounded-sm transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none";

function FooterHeading({ children }) {
  return (
    <h2 className="mb-[22px] text-lg leading-6 font-semibold text-white after:mt-3 after:block after:h-0.5 after:w-8 after:bg-current">
      {children}
    </h2>
  );
}

function FooterNavigation({ title, links }) {
  return (
    <nav aria-label={title}>
      <FooterHeading>{title}</FooterHeading>
      <ul className="grid gap-[18px]">
        {links.map(({ label, to }) => (
          <li key={to}>
            <Link to={to} className={FOOTER_LINK_CLASS}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactLink({ icon: Icon, label, href }) {
  const content = (
    <>
      <Icon className="size-[21px] shrink-0 text-white" strokeWidth={1.7} aria-hidden="true" />
      {label}
    </>
  );
  const className = `flex w-fit items-center gap-3.5 ${FOOTER_LINK_CLASS}`;

  return href
    ? <a href={href} className={className}>{content}</a>
    : <Link to={ROUTES.CONTACT} className={className}>{content}</Link>;
}

function SocialLinks({ links }) {
  const profiles = [
    { name: "Facebook", href: links.facebook, icon: <span className="text-[22px] leading-none font-semibold">f</span> },
    { name: "Instagram", href: links.instagram, icon: <Camera className="size-[19px]" /> },
    { name: "LinkedIn", href: links.linkedin, icon: <span className="rounded-[2px] border px-[2px] text-[12px] leading-[14px] font-semibold">in</span> },
    { name: "YouTube", href: links.youtube, icon: <SquarePlay className="size-[19px]" /> },
  ];
  const className = "grid size-[42px] place-items-center rounded-full bg-[#2d7486] text-white";

  return (
    <ul className="flex flex-wrap gap-[13px]" aria-label="Social media">
      {profiles.map(({ name, href, icon }) => (
        <li key={name}>
          {href ? (
            <a href={href} className={`${className} transition-colors hover:bg-[#428b9d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none`} aria-label={name}>
              <span aria-hidden="true">{icon}</span>
            </a>
          ) : (
            <span className={className} role="img" aria-label={`${name} profile unavailable`}>
              <span aria-hidden="true">{icon}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Footer({ logoSrc, contact = {}, socialLinks = {}, disclaimerHref, settings }) {
  const quickLinks = usePrimaryLinks();
  return (
    <footer className="bg-[#03495d] text-[15px] leading-[21px] text-[#b6d2db]">
      <div className="mx-auto w-[calc(100%-2.5rem)] max-w-[1280px] pt-10 pb-8 md:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)] xl:pt-[62px] xl:pb-[51px]">
        <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.57fr_0.93fr_1.45fr_1.51fr_1.68fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="pl-1.5"><SiteLogo src={logoSrc} inverse /></div>
            <p className="mt-[22px] max-w-[223px] text-base leading-[21px]">
              {settings?.description || "Connecting destinations and creating extraordinary aviation experiences through personalised helicopter and aircraft charter solutions."}
            </p>
          </div>
          <FooterNavigation title="Quick Links" links={quickLinks} />
          <FooterNavigation title="Charter Services" links={CHARTER_SERVICES.map(([label, slug]) => ({ label, to: getServicePath(slug) }))} />
          <FooterNavigation title="Specialised Services" links={SPECIALISED_SERVICES.map(([label, slug]) => ({ label, to: getServicePath(slug) }))} />
          <div>
            {settings?.showContactInfo !== false && <>
              <FooterHeading>Contact Us</FooterHeading>
              <ul className="grid gap-6 text-base">
              <li><ContactLink icon={MapPin} label="Office Address" href={contact.mapUrl} /></li>
              <li><ContactLink icon={Phone} label="Contact Number" href={contact.phone && `tel:${contact.phone}`} /></li>
              <li><ContactLink icon={Mail} label="Email Address" href={contact.email && `mailto:${contact.email}`} /></li>
              </ul>
            </>}
            {settings?.showSocialLinks !== false && <>
              <h2 className="mt-10 mb-4 text-lg leading-6 font-semibold text-white xl:mt-[50px]">Follow Us</h2>
              <SocialLinks links={socialLinks} />
            </>}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-[#c0d9de] pt-6 text-sm md:flex-row md:items-center md:justify-between xl:mt-[90px] xl:pt-[30px] xl:pr-[8.5%]">
          <p>{settings?.copyrightText || `© ${new Date().getFullYear()} Miaansh Aviation Services LLP. All Rights Reserved.`}</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link to={ROUTES.PRIVACY_POLICY} className={FOOTER_LINK_CLASS}>Privacy Policy</Link></li>
              <li className="flex gap-2"><span aria-hidden="true">|</span><Link to={ROUTES.TERMS_AND_CONDITIONS} className={FOOTER_LINK_CLASS}>Terms &amp; Conditions</Link></li>
              <li className="flex gap-2">
                <span aria-hidden="true">|</span>
                {disclaimerHref ? <a href={disclaimerHref} className={FOOTER_LINK_CLASS}>Disclaimer</a> : <span>Disclaimer</span>}
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
