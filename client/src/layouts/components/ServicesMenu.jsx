import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useMatch } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, ChevronDown, Compass, Crown, Flower2, Heart, Map, Mountain, Plane, PlaneTakeoff, UsersRound } from "lucide-react";
import { SheetClose } from "@/components/ui/sheet";
import { useDirectory } from "@/features/services/hooks/useServices";
import { getServicePath, ROUTES } from "@/shared/constants/routes.constants";
import ServicePreview from "./ServicePreview";
import "./services-menu.css";

const icons = {
  "helicopter-charter": Plane,
  "wedding-helicopter": Heart,
  "election-helicopter": UsersRound,
  "private-charters": PlaneTakeoff,
  "corporate-wedding": BriefcaseBusiness,
  "big-aircraft-charter": Plane,
  "vvip-charters": Crown,
  "helicopter-flower-dropping": Flower2,
  "helicopter-joy-rides": Mountain,
  "aerial-surveys": Map,
};

export default function ServicesMenu({ mobile = false, to, label, linkClass }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const root = useRef(null);
  const trigger = useRef(null);
  const timer = useRef(null);
  const id = useId();
  const detail = useMatch(ROUTES.SERVICE_DETAILS);
  const { data, error, retry } = useDirectory(open);
  const active = data?.find((item) => item._id === selected) || data?.[0];

  function change(next) {
    clearTimeout(timer.current);
    setOpen(next);
    if (next) setSelected(null);
  }

  function hover(event, next) {
    if (mobile || event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    if (next !== open) timer.current = setTimeout(() => change(next), next ? 100 : 180);
  }

  useEffect(() => {
    function dismiss(event) {
      if (!root.current?.contains(event.target)) change(false);
    }
    function escape(event) {
      if (event.key !== "Escape" || !open) return;
      event.preventDefault();
      event.stopPropagation();
      change(false);
      trigger.current?.focus();
    }
    const desktop = matchMedia("(min-width: 64rem)");
    const reset = () => change(false);
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", escape, true);
    desktop.addEventListener("change", reset);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", escape, true);
      desktop.removeEventListener("change", reset);
    };
  }, [open]);

  const closeSheet = (link) => mobile ? <SheetClose asChild>{link}</SheetClose> : link;
  return (
    <div ref={root} className={mobile ? "" : "flex min-h-[76px] items-center"}
      onPointerEnter={(event) => hover(event, true)}
      onPointerLeave={(event) => hover(event, false)}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) change(false);
      }}>
      <div className={`flex items-center ${mobile ? "justify-between" : ""} ${open || detail ? "text-home-coral" : ""}`}>
        {closeSheet(<NavLink to={to} onClick={() => change(false)} className={linkClass}>{label}</NavLink>)}
        <button type="button" ref={trigger} aria-label="Explore services" aria-controls={id} aria-expanded={open}
          onClick={() => change(!open)} className="grid h-11 w-11 place-items-center rounded-md focus-visible:outline-2 lg:w-6">
          <ChevronDown size={16} className="motion-safe:transition-transform" style={{ transform: open ? "rotate(180deg)" : undefined }} />
        </button>
      </div>
      <div id={id} style={{ "--menu-height": `${(data?.length || 0) * 40 + 144}px` }} inert={!open} className={mobile ? "service-accordion" : "service-panel"}>
        <div className="flex min-h-0 min-w-0 flex-col overflow-hidden">
          <p className="px-3 py-2 text-xs uppercase font-bold tracking-[.16em] text-home-teal">Explore our services</p>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {error ? <p className="p-3" role="alert">Services unavailable. <button type="button" onClick={retry} className="underline">Retry</button></p>
              : !data ? <p className="p-3" role="status">Loading services?</p>
              : !data.length ? <p className="p-3">No published services yet.</p>
              : data.map((item) => {
                const Icon = icons[item.slug] || Compass;
                const select = () => setSelected(item._id);
                return (
                  <div key={item._id}>
                    {closeSheet(
                      <NavLink to={getServicePath(item.slug)} onClick={() => change(false)}
                        onFocus={select} onMouseEnter={select} data-preview={!mobile && active === item}
                        className="service-option group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:-outline-offset-4 lg:min-h-10">
                        <Icon size={17} className="shrink-0" aria-hidden="true" />
                        <span className="min-w-0 flex-1 wrap-anywhere">{item.title}</span>
                        <ArrowRight size={16} className="shrink-0 motion-safe:transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" />
                      </NavLink>
                    )}
                  </div>
                );
              })}
          </div>
          {closeSheet(<Link to={to} onClick={() => change(false)} className="mt-2 flex min-h-11 items-center gap-2 border-t border-slate-200 px-3 font-bold text-home-teal focus-visible:outline-2 focus-visible:-outline-offset-2">View All Services <ArrowUpRight size={17} /></Link>)}
        </div>
        {!mobile && active && <ServicePreview service={active} onSelect={() => change(false)} />}
      </div>
    </div>
  );
}
