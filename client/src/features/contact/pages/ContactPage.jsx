import { usePageContent } from "@/features/cms/hooks/usePageContent";
import { useSettings } from "@/features/settings/hooks/useSettings";
import { Container } from "@/shared/components/common/Container";
import SEO from "@/shared/components/SEO";
import CTABanner from "@/shared/components/CTABanner";
import ErrorState from "@/shared/components/ErrorState";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import ContactHeroSection from "../components/ContactHeroSection";
import ContactInformation from "../components/ContactInformation";
import ContactEnquirySection from "../components/ContactEnquirySection";
import ContactMap from "../components/ContactMap";
import SocialConnectSection from "../components/SocialConnectSection";
import { contactAction, officeDetails } from "../utils/contact";
import "./contact.css";

export default function ContactPage() {
  const { data: page, loading, error, retry } = usePageContent("contact-us");
  const settings = useSettings();

  if (loading) return <main><Container role="status" aria-label="Loading contact details" className="my-10 h-[55vh] rounded-3xl bg-slate-100 motion-safe:animate-pulse" /></main>;
  if (error && error.response?.status !== 404) {
    return <main><Container className="py-12"><ErrorState onRetry={retry}>Contact information could not be loaded.</ErrorState></Container></main>;
  }
  if (page?.pageKey !== "contact") return <NotFoundPage />;

  const sections = new Map(page.sections?.filter((section) => section.isVisible !== false)
    .map((section) => [section.sectionKey, section.content]));
  const intro = sections.get("introduction") || sections.get("contact-introduction");
  const form = sections.get("enquiry") || sections.get("enquiry-form");
  const location = sections.get("office-location");
  const social = sections.get("social-connect");
  const cta = sections.get("cta");
  const office = officeDetails(settings);

  return (
    <main className="about-page contact-page bg-white wrap-anywhere">
      <SEO page={page} />
      {page.banner && page.banner.isVisible !== false
        ? <ContactHeroSection banner={page.banner} title={page.title} hasForm={Boolean(form)} />
        : <h1 className="sr-only">{page.title}</h1>}
      {intro && <ContactInformation content={intro} office={office} hasForm={Boolean(form)} />}
      {form && <ContactEnquirySection content={form} />}
      {location && <ContactMap content={location} office={office} />}
      {social && <SocialConnectSection content={social} settings={settings} />}
      {cta && (
        <div className="contact-cta">
          <CTABanner wide getButtonHandler={contactAction}
            content={{ ...cta, buttons: cta.buttons?.filter((button) => form || !contactAction(button)) }} />
        </div>
      )}
    </main>
  );
}
