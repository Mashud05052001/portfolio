// Vercel fills in the second one with the address of the live website.
const { NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;

export const siteConfig = {
  url: (
    NEXT_PUBLIC_SITE_URL ||
    (VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
};
