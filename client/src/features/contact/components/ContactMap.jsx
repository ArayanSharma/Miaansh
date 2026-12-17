import { ArrowUpRight, CalendarDays, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";

export default function ContactMap({ content, office }) {
  const rows = [
    { icon: MapPin, value: office.address },
    { icon: CalendarDays, value: office.hours },
    { icon: Phone, value: office.phone, href: office.call },
  ].filter((row) => row.value);

  return (
    <Container as="section" className="py-8">
      <SectionHeading content={content} />
      <div className="site-reveal relative mt-9 overflow-hidden rounded-3xl border border-home-teal bg-slate-50 shadow-md">
        {office.embed && (
          <iframe src={office.embed} loading="lazy" title="Office location map" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" className="block h-80 w-full lg:h-[520px]" />
        )}
        {(rows.length > 0 || office.directions || !office.embed) && (
          <div className={office.embed ? "bg-white p-6 lg:absolute lg:top-1/2 lg:right-12 lg:max-h-[90%] lg:w-[450px] lg:-translate-y-1/2 lg:overflow-auto lg:rounded-3xl lg:p-8 lg:shadow-lg" : "bg-white p-7"}>
            <h3 className="text-2xl font-bold">{office.name}</h3>
            {!office.embed && !office.address && !office.directions && <p className="mt-2 text-home-muted">Office location details are currently unavailable.</p>}
            {rows.map(({ icon: Icon, value, href }, index) => (
              <div key={index} className="mt-5 flex items-center gap-3 text-sm font-medium whitespace-pre-line">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-50 text-home-medium"><Icon size={18} aria-hidden="true" /></span>
                {href ? <a href={href}>{value}</a> : value}
              </div>
            ))}
            {office.directions && (
              <a href={office.directions} target="_blank" rel="noopener noreferrer" className="contact-action mt-6 inline-flex min-h-12 w-full max-w-[26rem] items-center justify-center gap-2 rounded-full font-bold">
                Get Directions <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </Container>
  );
}
