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

// The access token stays in memory only. After a reload, the login cookie,
// which no script can read, is exchanged for a new one.
let accessToken = "";
let refreshing: Promise<boolean> | undefined;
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

/** Returns false when there is no session, and throws when the server is down. */
export const refreshSession = () => {
  refreshing ??= send<string>("POST", "auth/refresh-token")
    .then((token) => {
      accessToken = token;
      return true;
    })
    .catch((error: ApiError) => {
      if (error.status === 401) return false;
      throw error;
    })
    .finally(() => {
      refreshing = undefined;
    });
  return refreshing;
};

/** Sends a request as the admin, and renews an expired token on the way. */
export const api = async <T>(
  method: TMethod,
  path: string,
  body?: unknown,
): Promise<T> => {
  try {
    return await send<T>(method, path, body);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
    if (await refreshSession()) return send<T>(method, path, body);

    notifySessionEnd();
    throw error;
  }
};

export const login = async (email: string, password: string) => {
  accessToken = await send<string>("POST", "auth/login", { email, password });
};

/** Shows a saved change on the website at once. */
export const publish = async (
  message: string,
  action?: { label: string; onClick: () => void },
) => {
  const isRefreshed = await refreshWebsite(accessToken).catch(() => false);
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
