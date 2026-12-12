import {
  useState,
  useEffect,
  useRef,
} from "react";

import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from
  "@/shared/components/PageHeader";

import { LoadingState } from
  "@/shared/components/LoadingState";

import { ErrorState } from
  "@/shared/components/ErrorState";

import { ConfirmDialog } from
  "@/shared/components/ConfirmDialog";

import { useNotification } from
  "@/shared/components/notifications/useNotification";

import { settingsApi } from "../api/settingsApi";
import { useSettings } from "../hooks/useSettings";

import { SettingsNavigation } from
  "../components/SettingsNavigation";

import { SettingsForm } from
  "../components/SettingsForm";

export default function SettingsPage() {
  const {
    settings,
    loading,
    error,
    refetch,
  } = useSettings();

  const notification = useNotification();

  const [activeGroup, setActiveGroup] =
    useState("general");

  const [snapshot, setSnapshot] = useState(null);

  const [isDirty, setIsDirty] = useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [pendingAction, setPendingAction] =
    useState(null);

  const [formVersion, setFormVersion] =
    useState(0);

  const mutationLock = useRef(false);

  useEffect(() => {
    if (settings) {
      setSnapshot(settings);
      setFormVersion((previous) => previous + 1);
    }
  }, [settings]);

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
      setFormVersion((previous) => previous + 1);
      refetch();
    }

    setPendingAction(null);
  };

  const saveGroup = async (group, values) => {
    if (mutationLock.current) {
      throw new Error("An update is already in progress");
    }

    mutationLock.current = true;

    try {
      await settingsApi.updateGroup(group, values);

      // Fetch canonical settings after successful update.
      let latest;

      try {
        latest = await settingsApi.getAll();
      } catch {
        notification.warning(
          "Settings saved",
          "Refresh the page to verify the latest values."
        );

        setSnapshot((previous) => ({
          ...previous,
          [group]: values,
        }));

        return values;
      }

      setSnapshot(latest);

      notification.success(
        "Settings updated successfully"
      );

      return latest[group];

    } finally {
      mutationLock.current = false;
    }
  };

  if (loading && !snapshot) {
    return (
      <LoadingState message="Loading website settings..." />
    );
  }

  if (!snapshot) {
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

        <SettingsForm
          key={`${activeGroup}-${formVersion}`}
          group={activeGroup}
          data={snapshot[activeGroup]}
          onSave={saveGroup}
          onDirtyChange={setIsDirty}
          onSubmittingChange={setIsSubmitting}
        />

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
