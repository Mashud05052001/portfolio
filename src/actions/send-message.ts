"use server";

import envConfig from "@/src/config/envConfig";
import { getProxyHeaders } from "@/src/lib/proxy-headers";
import { contactMeEmailSchema } from "@/src/schema/contact-email.schema";
import { cookies, headers } from "next/headers";

export type TSendResult =
  | { status: "sent" | "failed" | "not-configured" }
  /** Too many messages. The text says when the next one is possible. */
  | { status: "limited"; message: string };

const DEVICE_COOKIE = "device";
const TIMEOUT_MS = 20000;

/** The random id of this browser, for the limit on messages. */
const getDevice = async () => {
  const store = await cookies();
  const saved = store.get(DEVICE_COOKIE)?.value;
  if (saved) return saved;

  const device = crypto.randomUUID();
  store.set(DEVICE_COOKIE, device, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 365 * 24 * 60 * 60,
  });
  return device;
};

/** Hands a contact form message to the API, which saves and emails it. */
export async function sendMessage(data: unknown): Promise<TSendResult> {
  const proxyHeaders = getProxyHeaders(await headers());
  if (!envConfig.baseAPI || !proxyHeaders["x-proxy-secret"]) {
    return { status: "not-configured" };
  }

  const parsed = contactMeEmailSchema.safeParse(data);
  if (!parsed.success) return { status: "failed" };

  const { website, ...message } = parsed.data;
  // People can't see this field, so only a spam bot fills it in.
  if (website) return { status: "sent" };

  try {
    const response = await fetch(`${envConfig.baseAPI}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...proxyHeaders },
      body: JSON.stringify({ ...message, device: await getDevice() }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) return { status: "sent" };

    const result = await response.json();
    if (response.status === 429) {
      return { status: "limited", message: result.message };
    }
    throw new Error(`The API responded ${response.status}: ${result.message}`);
  } catch (error) {
    console.error("Could not send the contact message:", error);
    return { status: "failed" };
  }
}
