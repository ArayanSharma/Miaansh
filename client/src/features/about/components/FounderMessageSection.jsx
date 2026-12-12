import { Quote } from "lucide-react";
import { Container } from "@/shared/components/common/Container";
import Paragraphs from "@/shared/components/Paragraphs";

export default function FounderMessageSection({ quote }) {
  if (!quote?.trim()) return null;

  return (
    <section className="pb-9 lg:pb-14">
      <Container>
        <div className="site-reveal rounded-[20px] border border-home-medium bg-[#f8fbfd] px-6 py-7 sm:px-10 lg:px-[7%] lg:py-11">
          <h2 className="flex items-center gap-3 text-xl font-bold lg:text-2xl">
            <Quote className="size-7 shrink-0 text-home-medium" aria-hidden="true" />
            <span className="text-[#226b7d]">Founder’s Message</span>
          </h2>
          <blockquote className="mt-5 text-lg leading-snug lg:mt-7 lg:text-[1.6rem]">
            <Paragraphs text={quote} className="space-y-3" />
          </blockquote>
        </div>
      </Container>
    </section>
  );
}
