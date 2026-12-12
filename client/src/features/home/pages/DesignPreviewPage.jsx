import { Plane, ShieldCheck, Clock } from "lucide-react";

import { Section } from "@/shared/components/common/Section";
import { SectionHeading } from "@/shared/components/common/SectionHeading";
import { BrandButton } from "@/shared/components/common/BrandButton";

const previewCards = [
  {
    title: "Aviation Services",
    icon: Plane,
  },
  {
    title: "Safety Focus",
    icon: ShieldCheck,
  },
  {
    title: "Flexible Scheduling",
    icon: Clock,
  },
];

export default function DesignPreviewPage() {
  return (
    <main>
      <Section>
        <SectionHeading
          eyebrow="Design System Preview"
          heading="Miaansh Aviation"
          description="Temporary development preview for typography, spacing, colors and reusable components."
        />

        <div className="flex flex-wrap justify-center gap-4">
          <BrandButton showArrow>
            Primary Button
          </BrandButton>

          <BrandButton appearance="secondary">
            Secondary Button
          </BrandButton>

          <BrandButton appearance="accent">
            Request a Charter
          </BrandButton>

          <BrandButton appearance="outline">
            Learn More
          </BrandButton>
        </div>
      </Section>

      <Section background="light">
        <SectionHeading heading="Card Components" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {previewCards.map(({ title, icon: Icon }) => (
            <article
              key={title}
              className="brand-card space-y-4 p-6"
            >
              <Icon
                className="size-10 text-brand-secondary"
                aria-hidden="true"
              />

              <h3 className="heading-card">
                {title}
              </h3>

              <p className="body-default">
                Sample content for design system testing.
              </p>

              <BrandButton
                appearance="outline"
                buttonSize="sm"
                showArrow
              >
                Learn More
              </BrandButton>
            </article>
          ))}
        </div>
      </Section>

      <Section background="dark">
        <SectionHeading
          theme="dark"
          heading="Dark Section Preview"
          description="Testing text contrast and brand colors."
        />

        <div className="flex justify-center">
          <BrandButton appearance="white">
            White Button
          </BrandButton>
        </div>
      </Section>
    </main>
  );
}
