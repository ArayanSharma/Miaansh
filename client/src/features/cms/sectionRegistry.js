import HeroSection from "@/features/home/components/HeroSection";
import AboutSection from "@/features/home/components/AboutSection";
import ServicesSection from "@/features/home/components/ServicesSection";
import StrengthsSection from "@/features/home/components/StrengthsSection";
import FounderSection from "@/features/home/components/FounderSection";
import BlogsSection from "@/features/home/components/BlogsSection";
import GallerySection from "@/features/home/components/GallerySection";
import TestimonialsSection from "@/features/home/components/TestimonialsSection";
import CharterEnquirySection from "@/features/home/components/CharterEnquirySection";
import FAQSection from "@/features/faqs/components/FAQSection";

const sections = {
  hero: HeroSection,
  about: AboutSection,
  services: ServicesSection,
  features: StrengthsSection,
  founder: FounderSection,
  blogs: BlogsSection,
  gallery: GallerySection,
  testimonials: TestimonialsSection,
  enquiry: CharterEnquirySection,
  faq: FAQSection,
};

export function getSectionComponent(type, key, registry) {
  if (registry) return Object.hasOwn(registry, key) ? registry[key] : null;
  return Object.hasOwn(sections, type) ? sections[type] : null;
}
