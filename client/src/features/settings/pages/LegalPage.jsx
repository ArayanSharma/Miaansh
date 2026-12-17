import { Link } from "react-router-dom";
import SEO from "@/shared/components/SEO";
import { Container } from "@/shared/components/common/Container";
import ErrorState from "@/shared/components/ErrorState";
import Loader from "@/shared/components/Loader";
import { ROUTES } from "@/shared/constants/routes.constants";
import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getLegalSettings } from "../api/settingApi";

export default function LegalPage({ privacy = false }) {
  const { data, loading, error, retry } = usePublicResource(getLegalSettings);
  const title = privacy ? "Privacy Policy" : "Terms and Conditions";
  const path = privacy ? ROUTES.PRIVACY_POLICY : ROUTES.TERMS_AND_CONDITIONS;
  const text = data?.[privacy ? "privacyPolicy" : "termsAndConditions"]?.trim();
  const external = privacy && data?.privacyPolicyUrl;
  const url = external && URL.canParse(external) ? new URL(external) : null;
  const hasLink = url?.protocol === "https:" && url.href !== window.location.href;

  return (
    <main className="min-h-[60vh] bg-white">
      <SEO page={{ title, seo: { noIndex: !text }, description: text?.slice(0, 160) }} canonicalPath={path} />
      <Container className="max-w-4xl py-14">
        <h1 className="mb-8 text-4xl font-bold tracking-tight text-home-heading">{title}</h1>
        {loading && <Loader>Loading document…</Loader>}
        {error && <ErrorState onRetry={retry}>Unable to load this document.</ErrorState>}
        {text && <p className="leading-8 whitespace-pre-wrap text-home-heading wrap-anywhere">{text}</p>}
        {hasLink && <a className="block py-4 font-semibold text-home-teal underline" href={url.href}>View the privacy policy</a>}
        {data && !text && !hasLink && <p>This document is currently unavailable.</p>}
        <Link className="mt-8 inline-block font-semibold text-home-teal underline" to={ROUTES.CONTACT}>Contact our team</Link>
      </Container>
    </main>
  );
}
