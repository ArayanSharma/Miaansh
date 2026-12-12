import { Link } from "react-router-dom";
import { Image, MessageSquareQuote, Pencil } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ABOUT_HERO } from "../constants/aboutSections";
import { HomepageSectionDetails } from "./HomepageSectionDetails";

export function AboutHeroCard({ banner, editPath }) {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-xl border bg-white p-4">
      <div className="grid size-11 place-items-center rounded-lg bg-teal-50 text-teal-700">
        <Image className="size-5" aria-hidden="true" />
      </div>
      <div className="min-w-32 flex-1 space-y-1">
        <p className="font-semibold">About Hero</p>
        <p className="text-xs text-muted-foreground">Page Banner · Always first when visible</p>
        <HomepageSectionDetails config={ABOUT_HERO} content={banner ?? {}} />
      </div>
      <Badge variant="secondary">{banner?.isVisible ? "Visible" : "Hidden"}</Badge>
      <Button asChild variant="outline" size="sm">
        <Link to={editPath}><Pencil className="size-4" /> Edit Banner</Link>
      </Button>
    </div>
  );
}

export function FounderMessageCard({ section, disabled, onEdit }) {
  const hasQuote = Boolean(section.content?.quote?.trim());
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-xl border border-teal-200 bg-teal-50/40 p-4 sm:ml-8">
      <div className="grid size-11 place-items-center rounded-lg bg-teal-50 text-teal-700">
        <MessageSquareQuote className="size-5" aria-hidden="true" />
      </div>
      <div className="min-w-32 flex-1 space-y-1">
        <p className="font-semibold">Founder’s Message</p>
        <p className="text-xs text-muted-foreground">Founder quote · Appears immediately after the Founder section</p>
        {!hasQuote && <Badge variant="outline" className="border-amber-300 text-amber-900">Approved quote needed</Badge>}
      </div>
      <Badge variant="secondary">{section.isVisible && hasQuote ? "Visible" : "Hidden"}</Badge>
      <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => onEdit(section._id, "content.quote")}>
        <Pencil className="size-4" /> {hasQuote ? "Edit Quote" : "Add Quote"}
      </Button>
    </div>
  );
}
