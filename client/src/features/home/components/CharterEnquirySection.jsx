import { lazy, Suspense } from "react";
import Loader from "@/shared/components/Loader";
import { Container } from "@/shared/components/common/Container";

const CharterForm = lazy(() => import("@/features/enquiries/components/CharterForm"));

export default function CharterEnquirySection({ content }) {
  return (
    <section id="charter-enquiry" className="bg-home-cyan py-9">
      <Container className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr] lg:gap-8">
        <div className="flex flex-col justify-center rounded-[25px] bg-home-medium px-6 py-9 text-white lg:px-9 lg:py-12">
          {content.heading && <h2 className="home-heading lg:text-[clamp(2.4rem,4vw,3.5rem)] lg:leading-[1.23]">{content.heading}</h2>}
          {content.description && <p className="mt-6 text-lg leading-snug whitespace-pre-line lg:mt-10 lg:text-[clamp(1.15rem,1.8vw,1.65rem)]">{content.description}</p>}
        </div>
        <div className="min-w-0 rounded-[25px] bg-white p-5 shadow-[0_1px_16px_#034b5c20] sm:p-8">
          <h3 className="text-2xl font-bold tracking-tight sm:text-[2rem]">{content.subheading || "Request a Charter"}</h3>
          <p className="mt-1 mb-5 text-home-muted">Share your requirements with our aviation team.</p>
          <Suspense fallback={<Loader>Loading charter enquiry form…</Loader>}>
            <CharterForm content={content} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
