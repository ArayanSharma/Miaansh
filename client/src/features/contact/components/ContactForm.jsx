import CharterForm from "@/features/enquiries/components/CharterForm";
import { getLegalSettings } from "@/features/settings/api/settingApi";
import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { secureUrl } from "../utils/contact";
import { contactSchema } from "../schemas/contactSchema";

export default function ContactForm({ content }) {
  const { data, error, retry } = usePublicResource(getLegalSettings);
  const policy = data?.privacyPolicy?.trim();
  const destination = secureUrl(data?.privacyPolicyUrl);
  const consent = destination || policy ? (
    <span>
      I agree to the <a href={destination || "#privacy-policy"} target={destination ? "_blank" : undefined} rel="noopener noreferrer" className="font-semibold text-home-teal underline"
        onClick={destination ? undefined : () => { document.getElementById("privacy-policy").open = true; }}>Privacy Policy</a> and consent to being contacted regarding my enquiry.
    </span>
  ) : "I consent to being contacted regarding my enquiry.";

  return (
    <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
      <h3 className="text-2xl font-bold tracking-tight sm:text-[2rem]">{content.subheading}</h3>
      <p className="mt-2 mb-7 text-home-muted">{content.formDescription}</p>
      <CharterForm content={content} contactSchema={contactSchema} consent={consent} />
      {!destination && policy && (
        <details id="privacy-policy" className="mt-4 text-sm text-home-muted">
          <summary className="cursor-pointer font-semibold">Privacy Policy</summary>
          <p className="mt-3 whitespace-pre-wrap">{policy}</p>
        </details>
      )}
      {error && <button type="button" className="mt-3 text-sm underline" onClick={retry}>Retry loading privacy information</button>}
    </div>
  );
}
