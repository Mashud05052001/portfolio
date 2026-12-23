"use client";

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
    <button
      type="button"
      onClick={copy}
      className="btn btn-solid max-w-full select-text max-sm:!px-4"
    >
      <span className="truncate">{email}</span>
      <span
        aria-live="polite"
        className="border-l border-current pl-3 text-[13px] opacity-80"
      >
        {isCopied ? "Copied" : "Copy email"}
      </span>
    </button>
  );
}
