export default function SectionHeading({ content, centered = false, children }) {
  return (
    <div className={centered ? "mx-auto max-w-5xl text-center" : undefined}>
      {content.subheading && <p className="home-eyebrow mb-4">{content.subheading}</p>}
      {content.heading && <h2 className="home-heading">{content.heading}</h2>}
      {content.description && <p className="home-description mt-5 max-w-[66rem]">{content.description}</p>}
      {children}
    </div>
  );
}
