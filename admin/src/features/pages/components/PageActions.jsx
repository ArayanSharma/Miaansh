import { Link, generatePath } from "react-router-dom";

import {
  Pencil,
  Layers,
  MoreHorizontal,
  Globe,
  Search,
  EyeOff,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ROUTES } from "@/shared/constants/routes.constants";

import { PAGE_STATUS } from "../constants/page.constants";

export function PageActions({ page, onStatusChange }) {
  const sectionLabel = page.pageKey === "home" ? "Homepage sections" : page.pageKey === "about" ? "About Us sections" : "";
  const isPublished = page.status === PAGE_STATUS.PUBLISHED;

  return (
    <div className="flex items-center gap-1">
      <Button
        asChild
        variant="ghost"
        size="icon"
        title="Edit page"
      >
        <Link
          aria-label={`Edit ${page.title}`}
          to={generatePath(ROUTES.PAGE_EDIT, {
            id: page._id,
          })}
        >
          <Pencil className="size-4" />
        </Link>
      </Button>

      <Button
        asChild
        variant="ghost"
        size={sectionLabel ? "sm" : "icon"}
        title="Manage sections"
      >
        <Link
          aria-label={`Manage ${page.title} sections`}
          to={generatePath(ROUTES.PAGE_SECTIONS, {
            id: page._id,
          })}
        >
          <Layers className="size-4" />
          {sectionLabel}
        </Link>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="More page actions"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuItem asChild>
            <Link to={`${generatePath(ROUTES.PAGE_EDIT, { id: page._id })}?tab=seo`}>
              <Search className="size-4" />
              SEO Settings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onStatusChange(page)}
          >
            {isPublished ? (
              <EyeOff className="size-4" />
            ) : (
              <Globe className="size-4" />
            )}

            {isPublished ? "Unpublish" : "Publish"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
