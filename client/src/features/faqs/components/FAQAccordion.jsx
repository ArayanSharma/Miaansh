import { CircleMinus, CirclePlus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQAccordion({ items }) {
  return (
    <Accordion type="single" collapsible defaultValue={items[0]._id} className="gap-3">
      {items.map(({ _id, question, answer }) => (
        <AccordionItem key={_id} value={_id} className="rounded-lg bg-[#f8f8f8] not-last:border-0">
          <AccordionTrigger className="group gap-4 px-5 py-5 text-base font-bold hover:no-underline sm:text-lg [&>[data-slot=accordion-trigger-icon]]:hidden">
            <span>{question}</span>
            <CirclePlus className="size-5 shrink-0 text-home-coral group-aria-expanded:hidden" aria-hidden="true" />
            <CircleMinus className="hidden size-5 shrink-0 text-home-coral group-aria-expanded:block" aria-hidden="true" />
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-3 text-base leading-snug whitespace-pre-line text-home-muted motion-reduce:animate-none">{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
