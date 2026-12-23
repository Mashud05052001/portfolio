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
    <Link
      href={href}
      className="underline-link inline-flex items-center gap-1.5 justify-self-start text-body"
    >
      <ArrowLeft className="h-4 w-4" />
      {text}
    </Link>
  );
}
