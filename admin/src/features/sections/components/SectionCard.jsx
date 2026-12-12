import {
  ChevronUp,
  ChevronDown,
  Pencil,
  Layers,
  Image,
  FileText,
  UserRound,
  Plane,
  Images,
  Newspaper,
  CircleHelp,
  ShieldCheck,
  ClipboardList,
  MessageSquareQuote,
  Megaphone,
  Target,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

import { HomepageSectionDetails } from "./HomepageSectionDetails";
import { SECTION_LABELS } from "../constants/section.constants";

const SECTION_ICONS = {
  hero: Image,
  about: FileText,
  founder: UserRound,
  "vision-mission": Target,
  features: ShieldCheck,
  services: Plane,
  gallery: Images,
  testimonials: MessageSquareQuote,
  blogs: Newspaper,
  faq: CircleHelp,
  cta: Megaphone,
  enquiry: ClipboardList,
  "contact-form": ClipboardList,
};

export function SectionCard({
  section,
  index,
  total,
  disabled,
  onEdit,
  onVisibilityChange,
  onReorder,
  sectionConfig,
  additionalLabel,
  publicStatus,
}) {
  const Icon = SECTION_ICONS[section.type] || Layers;

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-xl border bg-white p-4">
      <div className="flex flex-col">
        <Button
          variant="ghost"
          size="icon"
          className="size-7"
          aria-label={`Move ${section.name} up`}
          disabled={disabled || index === 0}
          onClick={() => onReorder(index, index - 1)}
        >
          <ChevronUp className="size-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="size-7"
          aria-label={`Move ${section.name} down`}
          disabled={disabled || index === total - 1}
          onClick={() => onReorder(index, index + 1)}
        >
          <ChevronDown className="size-4" />
        </Button>
      </div>

      <div className="flex size-11 items-center justify-center rounded-lg bg-teal-50">
        <Icon className="size-5 text-teal-700" />
      </div>

      <div className="min-w-32 flex-1 space-y-1">
        <p className="font-semibold">
          {sectionConfig?.label || section.name || SECTION_LABELS[section.type]}
        </p>

        <p className="text-xs text-muted-foreground">
          {section.sectionKey} · Order {section.order}
        </p>
        {additionalLabel && !sectionConfig && <Badge variant="outline">{additionalLabel}</Badge>}
        {sectionConfig && <HomepageSectionDetails config={sectionConfig} content={section.content} publicStatus={publicStatus} />}
      </div>

      <Badge variant="secondary">
        {section.isVisible ? "Visible" : "Hidden"}
      </Badge>

      <Switch
        checked={section.isVisible}
        disabled={disabled}
        aria-label={`Show ${section.name}`}
        onCheckedChange={(value) =>
          onVisibilityChange(section._id, value)
        }
      />

      <Button
        variant="outline"
        size="sm"
        disabled={disabled}
        onClick={() => onEdit(section._id)}
      >
        <Pencil className="size-4" />
        Edit
      </Button>
    </div>
  );
}
