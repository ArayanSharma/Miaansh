import { useContext } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";

import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PagePathsContext, usePublicPagePath } from "@/features/cms/hooks/usePublicPagePath";
import { ROUTES } from "@/shared/constants/routes.constants";
import ServicesMenu from "./ServicesMenu";
import SiteLogo from "./SiteLogo";
import { usePrimaryLinks } from "./siteNavigation";

const NAV_LINK_CLASS = "site-nav-link rounded-sm transition-colors hover:text-home-teal aria-[current=page]:text-home-coral focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none";

const CHARTER_LINK_CLASS = "site-action inline-flex min-h-12 items-center justify-center rounded-full bg-home-coral px-[26px] text-sm font-bold text-white [text-shadow:0_1px_2px_#8b1524] transition-colors hover:bg-home-teal focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none";

export default function Header({ logoSrc, settings }) {
  const location = useLocation();
  const { path: servicesPath } = usePublicPagePath("services");
  const navLinks = usePrimaryLinks();
  const { error, retry } = useContext(PagePathsContext);
  const showNavigation = settings?.showNavigation !== false;
  const showCTA = settings?.showCTA !== false;
  const ctaLabel = settings?.ctaText || "Request a Charter";
  const ctaHref = settings?.ctaLink || ROUTES.REQUEST_CHARTER;
  const CtaLink = ctaHref.startsWith("/") ? Link : "a";
  const ctaProps = CtaLink === Link ? { to: ctaHref } : { href: ctaHref };
  return (
    <header className="relative z-30 border-y-[12px] border-[#f5f6f0] bg-white text-[#151515] lg:border-y-[24px]">
      {error && showNavigation && (
        <div role="alert" className="py-2 text-center text-sm">
          Navigation unavailable. <button type="button" onClick={retry} className="underline">Retry</button>
        </div>
      )}
      <div className="mx-auto grid min-h-[76px] w-[calc(100%-2.5rem)] max-w-[1306px] grid-cols-[1fr_auto] items-center md:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)] lg:grid-cols-[1fr_auto_1fr]">
        <SiteLogo src={logoSrc} />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm font-medium lg:flex xl:gap-[clamp(1.5rem,3.55vw,3.2rem)]">
          {showNavigation && navLinks.map(({ label, to }) => to === servicesPath ? (
            <ServicesMenu key={location.key} label={label} to={to} linkClass={NAV_LINK_CLASS} />
          ) : (
            <NavLink key={to} to={to} end={to !== ROUTES.BLOGS} className={NAV_LINK_CLASS}>{label}</NavLink>
          ))}
        </nav>
        <div className="hidden justify-self-end lg:block">
          {showCTA && <CtaLink {...ctaProps} className={CHARTER_LINK_CLASS}>{ctaLabel}</CtaLink>}
        </div>
        <div className="lg:hidden">
          {(showNavigation || showCTA) && <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation"
                className="grid size-11 place-items-center rounded-md transition-colors hover:bg-[#f5f6f0] focus-visible:outline-2 motion-reduce:transition-none"
              >
                <Menu aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined} className="overflow-y-auto bg-white p-6 pt-14 motion-reduce:animate-none">
              <SheetTitle className="sr-only">Main navigation</SheetTitle>
              <nav aria-label="Main navigation" className="grid gap-1">
                {showNavigation && navLinks.map(({ label, to }) => to === servicesPath ? (
                  <ServicesMenu key={location.key} mobile label={label} to={to} linkClass={NAV_LINK_CLASS} />
                ) : (
                  <SheetClose key={to} asChild>
                    <NavLink to={to} end={to !== ROUTES.BLOGS} className={`flex min-h-11 items-center font-medium ${NAV_LINK_CLASS}`}>
                      {label}
                    </NavLink>
                  </SheetClose>
                ))}
                {showCTA && (
                  <div className="mt-4">
                    <SheetClose asChild>
                      <CtaLink {...ctaProps} className={CHARTER_LINK_CLASS}>{ctaLabel}</CtaLink>
                    </SheetClose>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>}
        </div>
      </div>
    </header>
  );
}
