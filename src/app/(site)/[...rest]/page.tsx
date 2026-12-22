import { notFound } from "next/navigation";

/** Any address without a page, so the message appears with the site's menu. */
export default function Page() {
  notFound();
}
