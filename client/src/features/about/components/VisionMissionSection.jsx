import { Eye, Target } from "lucide-react";
import SectionHeading from "@/shared/components/SectionHeading";
import { Container } from "@/shared/components/common/Container";
import VisionMissionCard from "./VisionMissionCard";

export default function VisionMissionSection({ content }) {
  return (
    <section className="home-dark py-10 lg:py-12">
      <Container>
        <SectionHeading content={content} centered />
        {(content.vision || content.mission) && (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
            {content.vision && <VisionMissionCard item={content.vision} icon={Eye} />}
            {content.mission && <VisionMissionCard item={content.mission} icon={Target} />}
          </div>
        )}
      </Container>
    </section>
  );
}
