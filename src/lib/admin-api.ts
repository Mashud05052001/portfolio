import { refreshWebsite } from "@/src/actions/refresh-website";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

type TErrorSource = { path: string; message: string };
type TMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public errorSources: TErrorSource[] = [],
  ) {
    super(message);
  }
}

export const getErrorMessage = (error: unknown) =>
  error instanceof ApiError
    ? error.message
    : "Something went wrong. Try again.";

type TSession = { accessToken: string; secondsLeft: number };

// The access token stays in memory only and works for one minute. The login
// cookie, which no script can read, gives a new one until the hour is over.
const RENEW_AFTER_MS = 50 * 1000;
let accessToken = "";
let renewAt = 0;
let refreshing: Promise<number | null> | undefined;
let notifySessionEnd = () => {};

export const onSessionEnd = (callback: () => void) => {
  notifySessionEnd = callback;
};

const send = async <T>(
  method: TMethod,
  path: string,
  body?: unknown,
): Promise<T> => {
  const isForm = body instanceof FormData;
  const headers = new Headers();
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  if (body && !isForm) headers.set("Content-Type", "application/json");

  const response = await fetch(`/api/${path}`, {
    method,
    headers,
    body: isForm ? body : JSON.stringify(body),
    cache: "no-store",
  }).catch(() => null);
  // A server that is down answers with a page instead of JSON.
  const result = await response?.json().catch(() => null);

  if (!response || !result) {
    throw new ApiError(
      response?.status === 413
        ? "The file must be smaller than 3 MB"
        : "The server can’t be reached. Try again in a moment.",
      response?.status ?? 0,
    );
  }
  if (!response.ok) {
    throw new ApiError(result.message, response.status, result.errorSources);
  }
  return result.data;
};

/** Keeps the new token and returns the time at which the session ends. */
const startSession = (session: TSession) => {
  accessToken = session.accessToken;
  renewAt = Date.now() + RENEW_AFTER_MS;
  return Date.now() + session.secondsLeft * 1000;
};

/**
 * Returns the time at which the session ends, or null when there is none.
 * Throws when the server is down.
 */
export const refreshSession = () => {
  refreshing ??= send<TSession>("POST", "auth/refresh-token")
    .then(startSession)
    .catch((error: ApiError) => {
      if (error.status === 401) return null;
      throw error;
    })
    .finally(() => {
      refreshing = undefined;
    });
  return refreshing;
};

const renewToken = async () => {
  if (await refreshSession()) return;

  notifySessionEnd();
  throw new ApiError("Your login has ended. Log in again.", 401);
};

const getFreshToken = async () => {
  if (Date.now() >= renewAt) await renewToken();
  return accessToken;
};

/** Sends a request as the admin, and renews an old token on the way. */
export const api = async <T>(
  method: TMethod,
  path: string,
  body?: unknown,
): Promise<T> => {
  await getFreshToken();
  try {
    return await send<T>(method, path, body);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
    // The server did not accept who this is. Either the login cookie still
    // proves it, or this ends the session at once.
    await renewToken();
    return send<T>(method, path, body);
  }
};

/** Sends a code by email and returns the time at which it stops working. */
export const startLogin = async (email: string, password: string) => {
  const { codeSecondsLeft } = await send<{ codeSecondsLeft: number }>(
    "POST",
    "auth/login",
    { email, password },
  );
  return Date.now() + codeSecondsLeft * 1000;
};

/** Returns the time at which the session ends. */
export const confirmLogin = async (code: string) =>
  startSession(await send<TSession>("POST", "auth/login/confirm", { code }));

export const requestReset = (email: string) =>
  send("POST", "auth/forgot-password", { email });

export const resetPassword = (token: string, password: string) =>
  send("POST", "auth/reset-password", { token, password });

/** Shows a saved change on the website at once. */
export const publish = async (
  message: string,
  action?: { label: string; onClick: () => void },
) => {
  const isRefreshed = await getFreshToken()
    .then(refreshWebsite)
    .catch(() => false);
  // Prepares the new homepage now, so the next visitor doesn't wait for it.
  if (isRefreshed) fetch("/").catch(() => {});

  toast.success(message, {
    action,
    duration: action ? 10000 : 4000,
    description: isRefreshed
      ? "The website is up to date."
      : "The website will show it within a few minutes.",
  });
};

/** Loads data when the component appears. */
export const useApi = <T>(path: string) => {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<ApiError>();

  const reload = useCallback(async () => {
    setError(undefined);
    try {
      setData(await api<T>("GET", path));
    } catch (failure) {
      setError(failure as ApiError);
    }
  }, [path]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, error, reload };
};
