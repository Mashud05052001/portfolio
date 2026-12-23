/**
 * Proves to the API that a request comes from this website, and passes on the
 * visitor's own address. The API needs both for its limits.
 */
export const getProxyHeaders = (request: Headers): Record<string, string> => {
  const secret = process.env.API_PROXY_SECRET;
  const clientIp =
    request.get("x-real-ip") ??
    request.get("x-forwarded-for")?.split(",")[0].trim();
  if (!secret || !clientIp) return {};

  return { "x-proxy-secret": secret, "x-client-ip": clientIp };
};
