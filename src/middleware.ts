import envConfig from "@/src/config/envConfig";
import { NextRequest, NextResponse } from "next/server";

/**
 * Passes `/api/...` on to the backend. For the browser everything then comes
 * from one address, so the dashboard's login cookie is safe and always works.
 */
export function middleware(request: NextRequest) {
  if (!envConfig.baseAPI) {
    return NextResponse.json(
      { success: false, message: "NEXT_PUBLIC_BASE_API is not set" },
      { status: 503 },
    );
  }

  const headers = new Headers(request.headers);
  headers.delete("x-client-ip");
  headers.delete("x-proxy-secret");

  // Lets the backend count login attempts per visitor.
  const secret = process.env.API_PROXY_SECRET;
  const clientIp =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (secret && clientIp) {
    headers.set("x-proxy-secret", secret);
    headers.set("x-client-ip", clientIp);
  }

  const path = request.nextUrl.pathname.replace(/^\/api/, "");
  const url = new URL(`${envConfig.baseAPI}${path}${request.nextUrl.search}`);
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = { matcher: "/api/:path*" };
