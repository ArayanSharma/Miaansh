import { Link } from "react-router-dom";
import { Helicopter, Plane } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes.constants";

export default function SiteLogo({ src, inverse = false }) {
  return (
    <Link
      to={ROUTES.HOME}
      aria-label="Miaansh Aviation home"
      className={`inline-flex h-[72px] w-[120px] shrink-0 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${inverse ? "text-white" : "text-[#081d45]"}`}
    >
      {src ? (
        <img src={src} alt="" width="120" height="72" className="size-full object-contain" />
      ) : (
        <span aria-hidden="true" className="flex w-full flex-col items-center">
          <span className="relative h-[38px] w-full">
            <span className="absolute inset-x-3 -top-2 text-center text-[44px] leading-none font-black">M</span>
            <span className={`absolute top-[13px] left-1 h-[20px] w-[80px] -rotate-15 rounded-[100%] border-b-[3px] ${inverse ? "border-white" : "border-[#d89a00]"}`} />
            <Plane className="absolute top-2 left-1 size-7 -rotate-12" strokeWidth={1.8} />
            <Helicopter className="absolute top-0 right-1 size-7 -rotate-12" strokeWidth={1.8} />
          </span>
          <span className="text-[25px] leading-6 font-extrabold tracking-[-0.055em]">MIAANSH</span>
          <span className={`flex w-full items-center gap-1 text-[7px] leading-2 font-bold tracking-wide before:h-px before:flex-1 before:bg-current after:h-px after:flex-1 after:bg-current ${inverse ? "" : "text-[#a86a00]"}`}>
            AVIATION SERVICES LLP
          </span>
        </span>
      )}
    </Link>
  );
}
