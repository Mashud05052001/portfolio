"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function CopyEmail({ email }: { email: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      toast.error("Couldn’t copy the address. Please select it instead.");
    }
  };

  return (
    <button type="button" onClick={copy} className="secondary-action">
      {isCopied ? (
        <Check className="h-4 w-4 text-audio" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
      <span aria-live="polite">{isCopied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
