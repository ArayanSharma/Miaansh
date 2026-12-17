import SEO from "@/shared/components/SEO";
import { Link } from "react-router-dom";

import {
  Plane,
  ArrowLeft,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from
  "@/shared/constants/routes.constants";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16">

      <SEO page={{ title: "Page Not Found", seo: { noIndex: true } }} canonicalPath={window.location.pathname} />
      <div className="max-w-lg space-y-5 text-center">

        <Plane
          className="mx-auto size-12 text-teal-700"
          aria-hidden="true"
        />

        <p className="text-7xl font-bold text-slate-900">

          404

        </p>

        <h1 className="text-2xl font-semibold">

          Page Not Found

        </h1>

        <p className="text-slate-600">

          The page you are looking for may have
          been moved or is no longer available.

        </p>

        <Button asChild>

          <Link to={ROUTES.HOME}>

            <ArrowLeft className="size-4" />

            Back to Home

          </Link>

        </Button>

      </div>

    </main>
  );
}
