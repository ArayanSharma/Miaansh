import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
  generatePath,
} from "react-router-dom";

import { ArrowLeft, Layers } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { PageHeader } from "@/shared/components/PageHeader";

import { LoadingState } from "@/shared/components/LoadingState";

import { ErrorState } from "@/shared/components/ErrorState";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { ROUTES } from "@/shared/constants/routes.constants";

import { usePageDetails } from "../hooks/usePageDetails";

import { pageApi } from "../api/pageApi";

import { PageForm } from "../components/PageForm";

export default function EditPagePage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const initialTab = ["banner", "seo"].includes(requestedTab) ? requestedTab : "general";

  const navigate = useNavigate();

  const notification = useNotification();

  const { page, loading, error, refetch } =
    usePageDetails(id);

  const handleUpdate = async (data) => {
    const updatedPage = await pageApi.update(id, data);

    notification.success("Page updated successfully");

    return updatedPage;
  };

  if (loading) {
    return (
      <LoadingState message="Loading page details..." />
    );
  }

  if (error || !page) {
    return (
      <ErrorState
        message={error || "Page not found"}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" className="px-0">
        <Link to={ROUTES.PAGES}>
          <ArrowLeft className="size-4" />
          Back to Pages
        </Link>
      </Button>

      <PageHeader
        title={`Edit Page — ${page.title}`}
        description="Manage page information, banner and SEO settings."
      >
        <Badge variant="secondary">
          {page.status === "published"
            ? "Published"
            : "Draft"}
        </Badge>

        <Button asChild variant="outline">
          <Link
            to={generatePath(ROUTES.PAGE_SECTIONS, { id })}
          >
            <Layers className="size-4" />
            Manage Sections
          </Link>
        </Button>
      </PageHeader>

      <PageForm
        key={`${id}:${initialTab}`}
        initialTab={initialTab}
        page={page}
        onSubmit={handleUpdate}
        onCancel={() => navigate(ROUTES.PAGES)}
      />
    </div>
  );
}
