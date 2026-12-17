import { Component, Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { ErrorState } from "@/shared/components/ErrorState";
import { LoadingState } from "@/shared/components/LoadingState";

export class RouteErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <ErrorState
          message="This screen could not load. Reload the page to try again."
          onRetry={() => window.location.reload()}
        />
      );
    }
    return this.props.children;
  }
}

export function RouteOutlet() {
  const { pathname } = useLocation();

  return (
    <RouteErrorBoundary key={pathname}>
      <Suspense fallback={<LoadingState message="Loading page..." />}>
        <Outlet />
      </Suspense>
    </RouteErrorBoundary>
  );
}
