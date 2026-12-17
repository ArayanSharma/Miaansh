import {
  useState,
  useEffect,
  useRef,
} from "react";

import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";

import { LoadingState } from "@/shared/components/LoadingState";

import { ErrorState } from "@/shared/components/ErrorState";

import { ConfirmDialog } from "@/shared/components/ConfirmDialog";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { useSettings } from "../hooks/useSettings";

import { SettingsNavigation } from "../components/SettingsNavigation";

import { SettingsForm } from "../components/SettingsForm";

export default function SettingsPage() {
  const {
    settings,
    loading,
    error,
    refetch,
    saveGroup,
  } = useSettings();

  const notification = useNotification();

  const [activeGroup, setActiveGroup] =
    useState("general");

  const [isDirty, setIsDirty] = useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [pendingAction, setPendingAction] =
    useState(null);

  const mutationLock = useRef(false);

  useEffect(() => {
    if (!isDirty) return;

    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, [isDirty]);

  const changeGroup = (group) => {
    if (
      group === activeGroup ||
      isSubmitting ||
      mutationLock.current
    ) return;

    if (isDirty) {
      setPendingAction({
        type: "navigate",
        group,
      });

      return;
    }

    setActiveGroup(group);
  };

  const refreshSettings = () => {
    if (isSubmitting || mutationLock.current) return;

    if (isDirty) {
      setPendingAction({
        type: "refresh",
      });

      return;
    }

    refetch();
  };

  const confirmDiscard = () => {
    if (!pendingAction) return;

    setIsDirty(false);

    if (pendingAction.type === "navigate") {
      setActiveGroup(pendingAction.group);
    }

    if (pendingAction.type === "refresh") {
      refetch();
    }

    setPendingAction(null);
  };

  const handleSave = async (group, values) => {
    if (mutationLock.current) {
      throw new Error("An update is already in progress");
    }

    mutationLock.current = true;

    try {
      const saved = await saveGroup(group, values);
      notification.success("Settings updated successfully");
      return saved;

    } finally {
      mutationLock.current = false;
    }
  };

  if (loading && !settings) {
    return (
      <LoadingState message="Loading website settings..." />
    );
  }

  if (!settings) {
    return (
      <ErrorState
        title="Unable to load website settings"
        message={error || "Settings unavailable"}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">

      <PageHeader
        title="Website Settings"
        description="Manage global website configuration and business information."
      >

        <Button
          variant="outline"
          disabled={loading || isSubmitting}
          onClick={refreshSettings}
        >
          <RefreshCw className="size-4" />
          Refresh
        </Button>

      </PageHeader>

      {error && (
        <ErrorState
          title="Unable to refresh settings"
          message={error}
          onRetry={refreshSettings}
        />
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">

        <SettingsNavigation
          activeGroup={activeGroup}
          onChange={changeGroup}
          disabled={isSubmitting || loading}
        />

        {loading ? <LoadingState message="Refreshing settings..." /> : (
          <SettingsForm
            key={activeGroup}
            group={activeGroup}
            data={settings[activeGroup]}
            onSave={handleSave}
            onDirtyChange={setIsDirty}
            onSubmittingChange={setIsSubmitting}
          />
        )}

      </div>

      <ConfirmDialog
        open={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title="Discard Unsaved Changes?"
        description="Your unsaved settings changes will be lost."
        confirmLabel="Discard Changes"
        variant="destructive"
        onConfirm={confirmDiscard}
      />

    </div>
  );
}
