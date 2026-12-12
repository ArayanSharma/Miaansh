import { Pencil, Trash2, Star, Quote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import { StatusBadge } from "@/shared/components/StatusBadge";

import { formatDate } from "@/shared/utils/formatDate";

import { cn } from "@/lib/utils";

import { StarRating } from "./StarRating";

import { getCustomerInitials } from "../utils/testimonial.utils";

export function TestimonialCard({
  testimonial,
  disabled,
  onEdit,
  onDelete,
  onStatusChange,
  onFeaturedChange,
}) {
  const isActive = testimonial.status === "active";

  return (
    <Card className="flex h-full flex-col">
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex items-start gap-3">
          <Avatar className="size-12">
            <AvatarImage
              src={testimonial.avatar?.url}
              alt={testimonial.name}
            />

            <AvatarFallback>
              {getCustomerInitials(testimonial.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <h3 className="break-words font-semibold">
              {testimonial.name}
            </h3>

            <p className="break-words text-sm text-muted-foreground">
              {[
                testimonial.designation,
                testimonial.company,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label="Toggle featured testimonial"
            aria-pressed={testimonial.isFeatured}
            onClick={() =>
              onFeaturedChange(
                testimonial,
                !testimonial.isFeatured
              )
            }
          >
            <Star
              className={cn(
                "size-5",
                testimonial.isFeatured
                  ? "fill-amber-400 text-amber-500"
                  : "text-slate-400"
              )}
            />
          </Button>
        </div>

        {testimonial.rating !== null &&
          testimonial.rating !== undefined && (
            <StarRating
              value={testimonial.rating}
              readOnly
            />
          )}

        <div className="flex-1 space-y-2">
          <Quote className="size-6 text-teal-700/40" />

          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
            {testimonial.message}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <StatusBadge status={testimonial.status} />

          <span className="text-xs text-muted-foreground">
            Order: {testimonial.order}
          </span>
        </div>

        <p className="text-xs text-muted-foreground">
          Updated: {formatDate(testimonial.updatedAt)}
        </p>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div className="flex items-center gap-2">
          <Switch
            checked={isActive}
            disabled={disabled}
            aria-label={`Change visibility of ${testimonial.name}`}
            onCheckedChange={(checked) =>
              onStatusChange(
                testimonial,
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
            aria-label="Edit testimonial"
            onClick={() => onEdit(testimonial)}
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            disabled={disabled || isActive}
            aria-label="Delete testimonial"
            title={
              isActive
                ? "Deactivate before deleting"
                : "Delete testimonial"
            }
            onClick={() => onDelete(testimonial)}
          >
            <Trash2 className="size-4 text-red-600" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
