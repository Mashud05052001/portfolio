import envConfig from "@/src/config/envConfig";
import { getProxyHeaders } from "@/src/lib/proxy-headers";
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
  Object.entries(getProxyHeaders(request.headers)).forEach(([name, value]) =>
    headers.set(name, value),
  );

  const path = request.nextUrl.pathname.replace(/^\/api/, "");
  const url = new URL(`${envConfig.baseAPI}${path}${request.nextUrl.search}`);
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = { matcher: "/api/:path*" };
