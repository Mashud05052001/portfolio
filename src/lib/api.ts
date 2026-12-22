import envConfig from "@/src/config/envConfig";
import { TReturnData, TReturnWithMetaData } from "@/src/types";

const REVALIDATE_SECONDS = 120;
const REQUEST_TIMEOUT_MS = 8000;

const getApiUrl = (path: string) => {
  const baseAPI = envConfig.baseAPI?.replace(/\/$/, "");
  const apiPath = path.replace(/^\//, "");

  return baseAPI ? `${baseAPI}/${apiPath}` : null;
};

const getFetchOptions = (): RequestInit & { next: { revalidate: number } } => ({
  next: { revalidate: REVALIDATE_SECONDS },
  signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
});

export async function getCollection<T>(path: string): Promise<T[]> {
  const url = getApiUrl(path);

  if (!url) return [];

  try {
    const response = await fetch(url, getFetchOptions());

    if (!response.ok) return [];

    const payload = (await response.json()) as TReturnWithMetaData<T[]>;
    const data = payload?.data?.data;

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getItem<T>(path: string): Promise<T | null> {
  const url = getApiUrl(path);

  if (!url) return null;

  try {
    const response = await fetch(url, getFetchOptions());

    if (!response.ok) return null;

    const payload = (await response.json()) as TReturnData<T>;

    return payload?.success && payload?.data ? payload.data : null;
  } catch {
    return null;
  }
}
