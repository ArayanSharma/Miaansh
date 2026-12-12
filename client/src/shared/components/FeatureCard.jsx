import { createElement } from "react";
import OptimizedImage from "./OptimizedImage";
import { getFeatureIcon } from "@/shared/constants/featureIcons";

const styles = {
  strengths: "min-h-[164px] rounded-[18px] border border-[#c8c8c8] px-5 py-4",
  expertise: "min-h-[200px] rounded-[20px] border border-[#e1e8ed] p-5 lg:min-h-[232px] lg:p-6",
  highlight: "rounded-[20px] bg-[#f4f8fc] p-4",
};

export default function FeatureCard({ item, variant = "strengths" }) {
  const Icon = getFeatureIcon(item.icon);
  const hasIcon = item.image?.url || Icon;
  return (
    <li className={`site-card ${styles[variant]}`}>
      {hasIcon && (
        <div className={variant === "strengths" ? "mb-3" : "mb-4 grid size-14 place-items-center rounded-2xl bg-home-off-white"}>
          {item.image?.url
            ? <OptimizedImage media={item.image} sizes="32px" className="size-7 object-contain" />
            : createElement(Icon, { "aria-hidden": true, className: "size-7 text-home-medium", strokeWidth: 1.75 })}
        </div>
      )}
      <h3 className={`leading-tight font-bold ${variant === "highlight" ? "text-lg" : "text-xl"}`}>{item.title}</h3>
      {item.description && <p className={`leading-snug text-home-muted ${variant === "expertise" ? "mt-4 lg:text-lg" : "mt-2"}`}>{item.description}</p>}
    </li>
  );
}
