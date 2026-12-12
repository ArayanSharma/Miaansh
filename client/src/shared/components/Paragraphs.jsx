export default function Paragraphs({ text, className }) {
  return text ? (
    <div className={className}>
      {text.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line">{paragraph}</p>
      ))}
    </div>
  ) : null;
}
