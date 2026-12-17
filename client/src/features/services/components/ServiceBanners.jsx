import { ChevronRight } from "lucide-react";
import { serviceEnquiryPath } from "@/shared/constants/routes.constants";
import { Link, useParams } from "react-router-dom";
import CTAButton from "@/shared/components/CTAButton";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { usePublicPagePath } from "@/features/cms/hooks/usePublicPagePath";

function Actions({ buttons }) {
  const { slug } = useParams();
  if (!buttons?.length) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {buttons.map((button, index) => (
        <CTAButton key={index} button={{ ...button, href: serviceEnquiryPath(button.href, slug) }} variant={button.variant === "primary" ? "white" : button.variant} />
      ))}
    </div>
  );
}

function Backdrop({ media, mobile, priority }) {
  return (
    <>
      <OptimizedImage media={media} mobile={mobile} priority={priority} sizes="(min-width:1440px) 1340px, 94vw"
        alt="" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-black/50 to-black/15 max-sm:bg-black/25" />
    </>
  );
}

export function ServiceHeroSection({ service }) {
  const { title, banner, thumbnail, shortDescription } = service;
  const { path } = usePublicPagePath("services");
  const visible = banner?.isVisible;
  return (
    <header className={visible
      ? "relative isolate space-y-5 overflow-hidden rounded-3xl bg-home-heading px-6 py-10 text-white sm:p-12 lg:px-14 lg:py-14"
      : "space-y-5 py-5"}>
      {visible && <Backdrop media={banner.image || thumbnail} mobile={banner.mobileImage} priority />}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-semibold">
        <Link className="hover:underline" to="/">Home</Link><ChevronRight size={14} />
        <Link className="hover:underline" to={path}>Our Services</Link><ChevronRight size={14} />
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="max-w-4xl text-inherit text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-[56px]">
        {(visible && banner.heading) || title}
      </h1>
      {visible && <>
        {banner.subheading && <p className="text-xl font-semibold">{banner.subheading}</p>}
        <p className="max-w-lg text-lg leading-snug sm:text-xl">{banner.description || shortDescription}</p>
        <Actions buttons={banner.buttons} />
      </>}
    </header>
  );
}

export function ServiceCTASection({ content }) {
  return (
    <section className="relative isolate flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-home-heading p-7 text-white sm:px-14 sm:py-9 lg:flex-row lg:items-center">
      <Backdrop media={content.backgroundImage} mobile={content.mobileImage} />
      <div className="max-w-md space-y-3">
        <h2 className="text-white text-3xl font-bold tracking-tight sm:text-4xl">{content.heading}</h2>
        <p className="text-lg leading-snug">{content.description}</p>
      </div>
      <Actions buttons={content.buttons} />
    </section>
  );
}
