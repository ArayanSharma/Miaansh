import CTABanner from "@/shared/components/CTABanner";

export default function GalleryCTASection({ content }) {
  return (
    <div className="[&_.home-dark]:rounded-[30px] [&_.home-dark]:bg-[#0c192b] [&_.home-dark]:ring-1 [&_.home-dark]:ring-inset [&_.home-dark]:ring-black/10 [&_.home-heading]:max-w-[48rem] [&_.home-description]:max-w-[42rem] [&_.site-action:nth-child(2)_svg]:hidden max-sm:[&_.site-action]:w-full">
      <CTABanner content={content} wide />
    </div>
  );
}
