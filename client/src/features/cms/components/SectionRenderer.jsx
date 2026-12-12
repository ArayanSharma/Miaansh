import { getSectionComponent } from "../sectionRegistry";

export default function SectionRenderer({ page, sections, registry }) {
  return sections.map((section) => {
    const Component = getSectionComponent(section.type, section.sectionKey, registry);
    if (!Component) return null;
    return <Component key={section._id || section.sectionKey} content={section.content ?? {}} page={page} />;
  });
}
