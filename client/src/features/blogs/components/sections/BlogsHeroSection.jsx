import { ArrowDown } from "lucide-react";
import HeroBanner from "@/shared/components/HeroBanner";
import CTAButton from "@/shared/components/CTAButton";

function explore(event) {
  const section = document.getElementById("featured-blogs") || document.getElementById("blogs-list");
  if (!section) return;
  event.preventDefault();
  section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

export default function BlogsHeroSection({ banner, title }) {
  return (
    <div className="blogs-hero pb-6">
      <HeroBanner banner={banner} title={title} renderButton={(button, index) => (
        <CTAButton key={index} button={button} icon={ArrowDown} variant="white"
          onClick={button.href === "/blogs#featured-blogs" && button.target !== "_blank" ? explore : undefined} />
      )} />
    </div>
  );
}
