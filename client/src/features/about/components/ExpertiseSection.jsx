import FeatureCard from "@/shared/components/FeatureCard";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";

export default function ExpertiseSection({ content }) {
  return (
    <section className="py-9 lg:py-14">
      <Container>
        <SectionHeading content={content} centered />
        {!!content.items?.length && (
          <ul className="mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.items.map((item, index) => <FeatureCard key={index} item={item} variant="expertise" />)}
          </ul>
        )}
      </Container>
    </section>
  );
}
