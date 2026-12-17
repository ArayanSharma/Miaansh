import {
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
} from "react";

import {
  CircleCheck,
  CircleAlert,
  Info,
  TriangleAlert,
  X,
} from "lucide-react";

import { NotificationContext } from "./NotificationContext";

const NOTIFICATION_TYPES = {
  success: {
    icon: CircleCheck,
    style: "border-green-200 text-green-700",
  },
  error: {
    icon: CircleAlert,
    style: "border-red-200 text-red-700",
  },
  info: {
    icon: Info,
    style: "border-blue-200 text-blue-700",
  },
  warning: {
    icon: TriangleAlert,
    style: "border-amber-200 text-amber-700",
  },
};

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const nextId = useRef(0);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current.get(id));

    timers.current.delete(id);

    setNotifications((previous) =>
      previous.filter(
        (notification) => notification.id !== id
      )
    );
  }, []);

  const notify = useCallback(
    ({
      type = "info",
      title,
      message = "",
      duration = 5000,
    }) => {
      const id = ++nextId.current;

      setNotifications((previous) => [
        ...previous,
        {
          id,
          type,
          title,
          message,
        },
      ]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismiss(id);
        }, duration);

        timers.current.set(id, timer);
      }

      return id;
    },
    [dismiss]
  );

  useEffect(() => {
    const activeTimers = timers.current;

    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer));

      activeTimers.clear();
    };
  }, []);

  const value = useMemo(
    () => ({
      notify,
      dismiss,

      success: (title, message) =>
        notify({
          type: "success",
          title,
          message,
        }),

      error: (title, message) =>
        notify({
          type: "error",
          title,
          message,
          duration: 8000,
        }),

      info: (title, message) =>
        notify({
          type: "info",
          title,
          message,
        }),

      warning: (title, message) =>
        notify({
          type: "warning",
          title,
          message,
        }),
    }),
    [notify, dismiss]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}

      <div
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-none fixed bottom-4 right-4 z-[100] flex max-h-[70dvh] w-[calc(100%-2rem)] flex-col gap-3 overflow-y-auto sm:w-96"
      >
        {notifications.map((notification) => {
          const config =
            NOTIFICATION_TYPES[notification.type] ||
            NOTIFICATION_TYPES.info;

          const Icon = config.icon;

          return (
            <div
              key={notification.id}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-white p-4 shadow-lg ${config.style}`}
            >
              <Icon className="mt-0.5 size-5 shrink-0" />

              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-semibold">
                  {notification.title}
                </p>

                {notification.message && (
                  <p className="mt-1 break-words text-xs text-slate-600">
                    {notification.message}
                  </p>
                )}
              </div>

              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismiss(notification.id)}
                className="rounded p-1 hover:bg-slate-100"
              >
                <X className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </NotificationContext.Provider>
  );
}
