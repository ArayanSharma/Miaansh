import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const styles = {
  primary: "border-transparent bg-home-coral text-home-heading hover:bg-home-teal hover:text-white",
  secondary: "border-transparent bg-home-cyan text-home-teal hover:bg-white",
  white: "border-transparent bg-white text-home-heading hover:bg-home-cyan",
  outline: "border-current text-current hover:bg-current/10",
};

export default function CTAButton({ button, variant = button.variant, icon: Icon = ArrowUpRight, onClick }) {
  const { href, label, target } = button;
  if (!href || !label) return null;
  const className = `site-action inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border px-6 text-sm font-semibold transition-colors motion-reduce:transition-none ${styles[variant] || styles.primary}`;
  const contents = <>{label}<Icon className="site-action-icon size-4" aria-hidden="true" /></>;

  if (href.startsWith("/") && target !== "_blank") return <Link onClick={onClick} to={href} className={className}>{contents}</Link>;
  return <a onClick={onClick} href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={className}>{contents}</a>;
}
