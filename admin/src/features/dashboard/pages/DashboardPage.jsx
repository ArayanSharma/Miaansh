import { useAuth } from "@/features/auth/hooks/useAuth";

import { PageHeader } from "@/shared/components/PageHeader";

import { WelcomeBanner } from "../components/WelcomeBanner";

import { QuickAccessSection } from "../components/QuickAccessSection";

import { QUICK_ACCESS_GROUPS } from "../constants/dashboard.constants";

export default function DashboardPage() {
  const { admin } = useAuth();

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <PageHeader
        title="Dashboard"
        description="Miaansh Aviation Content Management System"
      />

      {/* Welcome Banner */}
      <WelcomeBanner adminName={admin?.name} />

      {/* Quick Access Modules */}
      {QUICK_ACCESS_GROUPS.map((group) => (
        <QuickAccessSection
          key={group.title}
          title={group.title}
          items={group.items}
        />
      ))}
    </div>
  );
}
