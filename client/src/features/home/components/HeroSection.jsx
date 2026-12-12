import BannerSlider from "@/features/banners/components/BannerSlider";
import { useBanners } from "@/features/banners/hooks/useBanners";

export default function HeroSection({ content, page }) {
  const { data } = useBanners("home-hero");
  const fallback = { ...content, desktopImage: content.image, heading: content.heading || page.title };
  const slides = data?.length
    ? data.map((banner) => ({ ...banner, heading: banner.heading || fallback.heading }))
    : [fallback];

  return <BannerSlider slides={slides} />;
}
