import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BackLink({
  href,
  text,
}: {
  href: string;
  text: string;
}) {
  return (
    <Link href={href} className="text-link mb-6">
      <ArrowLeft className="h-4 w-4" />
      {text}
    </Link>
  );
}
