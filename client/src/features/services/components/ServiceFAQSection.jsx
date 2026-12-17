import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getFAQs } from "@/features/faqs/api/faqApi";
import ErrorState from "@/shared/components/ErrorState";
import { usePublicResource } from "@/shared/hooks/usePublicResource";

export default function ServiceFAQSection({ slug, settings = {} }) {
  const { data, loading, error, retry } = usePublicResource(getFAQs, JSON.stringify({
    serviceSlug: slug, limit: 50, includeGeneral: !!settings.includeGeneral,
  }));
  if (loading) return <p role="status">Loading questions...</p>;
  if (error) return <ErrorState onRetry={retry}>Questions could not be loaded.</ErrorState>;
  if (!data?.length) return null;

  return (
    <section className="grid gap-6 lg:grid-cols-[35%_1fr] lg:px-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{settings.heading || "Frequently Asked Questions"}</h2>
        {settings.description && <p className="mt-3 max-w-xs text-lg">{settings.description}</p>}
      </div>
      <Accordion type="single" collapsible defaultValue={settings.openFirst === false ? undefined : data[0]._id} className="gap-2">
        {data.map(({ _id, question, answer }) => (
          <AccordionItem key={_id} value={_id} className="rounded-2xl border border-gray-200 data-[state=open]:border-home-coral/30 data-[state=open]:bg-home-coral/5">
            <AccordionTrigger className="items-center gap-4 rounded-2xl px-6 text-base font-bold aria-expanded:bg-home-coral/10">{question}</AccordionTrigger>
            <AccordionContent className="px-7 py-3 text-base whitespace-pre-line">{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
