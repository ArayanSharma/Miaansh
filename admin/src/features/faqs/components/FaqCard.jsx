import { useState } from "react";

import {
  ChevronDown,
  Pencil,
  Trash2,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

import { StatusBadge } from "@/shared/components/StatusBadge";

import { cn } from "@/lib/utils";

import { getFaqScopeLabel } from "../utils/faq.utils";

export function FaqCard({
  faq,
  disabled,
  onEdit,
  onDelete,
  onStatusChange,
  onFeaturedChange,
}) {
  const [expanded, setExpanded] = useState(false);

  const isActive = faq.status === "active";

  const answerId = `faq-answer-${faq._id}`;

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex items-center gap-3 p-4">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={answerId}
          onClick={() => setExpanded(!expanded)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span className="text-sm text-muted-foreground">
            {faq.order}
          </span>

          <div className="min-w-0 flex-1 space-y-2">
            <h3 className="break-words font-medium">
              {faq.question}
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">
                {getFaqScopeLabel(faq)}
              </Badge>

              <StatusBadge status={faq.status} />
            </div>
          </div>

          <ChevronDown
            className={cn(
              "size-4 shrink-0 transition-transform",
              expanded && "rotate-180"
            )}
          />
        </button>
      </div>

      <div
        id={answerId}
        hidden={!expanded}
        className="border-t bg-muted/20 p-4"
      >
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
          {faq.answer}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
        <div className="flex items-center gap-2">
          <Switch
            checked={isActive}
            disabled={disabled}
            aria-label={`Change visibility of ${faq.question}`}
            onCheckedChange={(checked) =>
              onStatusChange(
                faq,
                checked ? "active" : "inactive"
              )
            }
          />

          <span className="text-xs text-muted-foreground">
            {isActive ? "Visible" : "Hidden"}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label="Toggle featured FAQ"
            aria-pressed={faq.isFeatured}
            onClick={() =>
              onFeaturedChange(faq, !faq.isFeatured)
            }
          >
            <Star
              className={cn(
                "size-4",
                faq.isFeatured
                  ? "fill-amber-400 text-amber-500"
                  : "text-slate-400"
              )}
            />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label="Edit FAQ"
            onClick={() => onEdit(faq)}
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            disabled={disabled || isActive}
            aria-label="Delete FAQ"
            title={
              isActive
                ? "Deactivate before deleting"
                : "Delete FAQ"
            }
            onClick={() => onDelete(faq)}
          >
            <Trash2 className="size-4 text-red-600" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
