import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";

import axios from "axios";

import { AuthContext } from "../context/AuthContext";

import { authApi } from "../api/authApi";

import {
  AUTH_STATUS,
  AUTH_MESSAGES,
} from "../constants/auth.constants";

import { subscribeAuthExpired } from "@/api/authEvents";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);

  const [status, setStatus] = useState(AUTH_STATUS.LOADING);

  const [sessionMessage, setSessionMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const sessionController = useRef(null);

  const operationLock = useRef(false);

  // Cancel previous session verification
  const cancelSessionCheck = useCallback(() => {
    sessionController.current?.abort();
    sessionController.current = null;
  }, []);

  // Clear authentication state
  const clearAuth = useCallback(
    (message = "") => {
      cancelSessionCheck();

      setAdmin(null);

      setStatus(AUTH_STATUS.UNAUTHENTICATED);

      setSessionMessage(message);
    },
    [cancelSessionCheck]
  );

  // Restore existing admin session
  const restoreSession = useCallback(async () => {
    cancelSessionCheck();

    const controller = new AbortController();

    sessionController.current = controller;

    setStatus(AUTH_STATUS.LOADING);
    setSessionMessage("");

    try {
      const data = await authApi.getMe(controller.signal);

      if (controller.signal.aborted) {
        return;
      }

      setAdmin(data);

      setStatus(AUTH_STATUS.AUTHENTICATED);
    } catch (error) {
      if (
        axios.isCancel(error) ||
        controller.signal.aborted
      ) {
        return;
      }

      setAdmin(null);

      if (error.response?.status === 401) {
        setStatus(AUTH_STATUS.UNAUTHENTICATED);

        return;
      }

      setStatus(AUTH_STATUS.ERROR);

      setSessionMessage(
        getErrorMessage(error, AUTH_MESSAGES.SESSION_ERROR)
      );
    } finally {
      if (sessionController.current === controller) {
        sessionController.current = null;
      }
    }
  }, [cancelSessionCheck]);

  // Listen for expired sessions
  useEffect(() => {
    const unsubscribe = subscribeAuthExpired(() => {
      clearAuth(AUTH_MESSAGES.SESSION_EXPIRED);
    });

    return unsubscribe;
  }, [clearAuth]);

  // Restore session on application mount
  useEffect(() => {
    restoreSession();

    return cancelSessionCheck;
  }, [restoreSession, cancelSessionCheck]);

  // Prevent overlapping authentication mutations
  const runAuthOperation = useCallback(async (operation) => {
    if (operationLock.current) {
      throw new Error(
        "Another authentication operation is in progress"
      );
    }

    operationLock.current = true;

    setIsSubmitting(true);

    try {
      return await operation();
    } finally {
      operationLock.current = false;

      setIsSubmitting(false);
    }
  }, []);

  // Login
  const login = useCallback(
    (credentials) =>
      runAuthOperation(async () => {
        cancelSessionCheck();
        setSessionMessage("");

        await authApi.login(credentials);

        // Retrieve canonical admin profile
        const profile = await authApi.getMe();

        setAdmin(profile);

        setStatus(AUTH_STATUS.AUTHENTICATED);

        return profile;
      }),
    [runAuthOperation, cancelSessionCheck]
  );

  // Logout
  const logout = useCallback(
    () =>
      runAuthOperation(async () => {
        cancelSessionCheck();

        try {
          await authApi.logout();

          clearAuth(AUTH_MESSAGES.LOGOUT_SUCCESS);
        } catch (error) {
          if (error.response?.status === 401) {
            clearAuth(AUTH_MESSAGES.SESSION_EXPIRED);

            return;
          }

          // Do not claim successful logout
          // if the backend request failed.
          throw error;
        }
      }),
    [runAuthOperation, cancelSessionCheck, clearAuth]
  );

  // Update profile
  const updateProfile = useCallback(
    (payload) =>
      runAuthOperation(async () => {
        const updatedAdmin =
          await authApi.updateProfile(payload);

        setAdmin(updatedAdmin);

        return updatedAdmin;
      }),
    [runAuthOperation]
  );

  // Change password
  const changePassword = useCallback(
    (payload) =>
      runAuthOperation(async () => {
        await authApi.changePassword(payload);

        clearAuth(AUTH_MESSAGES.PASSWORD_CHANGED);
      }),
    [runAuthOperation, clearAuth]
  );

  // Clear notification message
  const clearSessionMessage = useCallback(() => {
    setSessionMessage("");
  }, []);

  const isAuthenticated =
    status === AUTH_STATUS.AUTHENTICATED && Boolean(admin);

  const isLoading = status === AUTH_STATUS.LOADING;

  const value = useMemo(
    () => ({
      admin,
      status,

      isAuthenticated,
      isLoading,
      isSubmitting,

      sessionMessage,

      login,
      logout,
      restoreSession,
      updateProfile,
      changePassword,
      clearSessionMessage,
    }),
    [
      admin,
      status,
      isAuthenticated,
      isLoading,
      isSubmitting,
      sessionMessage,
      login,
      logout,
      restoreSession,
      updateProfile,
      changePassword,
      clearSessionMessage,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
