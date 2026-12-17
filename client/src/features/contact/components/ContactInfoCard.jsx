import { ArrowUpRight } from "lucide-react";
import { scrollToEnquiry } from "../utils/contact";

export default function ContactInfoCard({ icon: Icon, heading, description, value, action, href, external }) {
  return (
    <article className="contact-card flex min-w-0 flex-col rounded-[20px] border border-slate-200 bg-white p-6 pb-4 text-home-heading">
      <span className="contact-symbol grid size-14 place-items-center rounded-[18px] bg-slate-50 text-home-medium">
        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-2xl font-bold">{heading}</h3>
      <p className="mt-3 mb-6 flex-1 leading-snug text-home-muted">{description}</p>
      <p className="min-h-10 text-sm font-medium whitespace-pre-line">{value || "Currently unavailable"}</p>
      <div className={href ? "mt-3 min-h-12 border-t border-slate-200 pt-1" : "lg:min-h-[60px]"}>
        {href && (
          <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
            onClick={href === "#contact-enquiry" ? scrollToEnquiry : undefined}
            className="flex min-h-11 items-center justify-between gap-1 font-bold text-[#c9283b] hover:text-home-teal">
            {action} <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
