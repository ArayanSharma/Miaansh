import CTABanner from "@/shared/components/CTABanner";

export default function BlogsCTASection({ content }) {
  return (
    <div className="blogs-cta">
      <CTABanner content={content} wide />
    </div>
  );
}
