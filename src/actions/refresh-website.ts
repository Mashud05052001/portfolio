"use server";

import envConfig from "@/src/config/envConfig";
import { CONTENT_TAG } from "@/src/lib/content";
import { revalidateTag } from "next/cache";

/** Makes the website show new content at once. Only for the logged-in admin. */
export async function refreshWebsite(accessToken: string): Promise<boolean> {
  const response = await fetch(`${envConfig.baseAPI}/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  if (!response.ok) return false;

  revalidateTag(CONTENT_TAG);
  return true;
}
