import envConfig from "@/src/config/envConfig";
import { TReturnData, TReturnWithMetaData } from "@/src/types";

const REVALIDATE_SECONDS = 120;
const REQUEST_TIMEOUT_MS = 8000;

const request = (path: string) => {
  const baseAPI = envConfig.baseAPI?.replace(/\/$/, "");
  if (!baseAPI) throw new Error("NEXT_PUBLIC_BASE_API is not set");

  return fetch(`${baseAPI}/${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
};

/** Returns null when the API can't be reached, so callers can tell that from an empty list. */
export async function getCollection<T>(path: string): Promise<T[] | null> {
  try {
    const response = await request(path);
    if (!response.ok) throw new Error(`API responded ${response.status}`);

    const payload = (await response.json()) as TReturnWithMetaData<T[]>;
    return payload.data.data;
  } catch (error) {
    console.error(`Could not load ${path}:`, error);
    return null;
  }
}

/** Returns null when the item doesn't exist, and throws when the API is failing. */
export async function getItem<T>(path: string): Promise<T | null> {
  const response = await request(path);
  if (response.status >= 500) {
    throw new Error(`API responded ${response.status} for ${path}`);
  }
  if (!response.ok) return null;

  const payload = (await response.json()) as TReturnData<T>;
  return payload.data;
}
