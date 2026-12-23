"use client";

import { api, getErrorMessage, useApi } from "@/src/lib/admin-api";
import { formatDate } from "@/src/lib/format-date";
import { Mail, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import LoadState from "./LoadState";

type TMessage = {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

export default function MessageList() {
  const { data, error, reload } = useApi<TMessage[]>("contact");
  const [isBusy, setIsBusy] = useState(false);

  const remove = async ({ _id, name }: TMessage) => {
    if (!window.confirm(`Delete the message from ${name} forever?`)) return;

    setIsBusy(true);
    try {
      await api("DELETE", `contact/${_id}`);
      toast.success("Message deleted");
    } catch (failure) {
      toast.error(getErrorMessage(failure));
    } finally {
      await reload();
      setIsBusy(false);
    }
  };

  return (
    <>
      <h1 className="font-display text-2xl font-bold">Messages</h1>
      <p className="mb-4 mt-1 text-sm text-muted">
        What visitors sent with the contact form. You also get each one by
        email.
      </p>
      {!data ? (
        <LoadState error={error} onRetry={reload} />
      ) : data.length === 0 ? (
        <p className="text-sm text-muted">No messages yet.</p>
      ) : (
        <ul className="space-y-3">
          {data.map((message) => (
            <li
              key={message._id}
              className="rounded-xl border border-line p-3 text-sm"
            >
              <div className="flex items-start gap-1">
                <div className="mr-auto min-w-0">
                  <h2 className="break-words font-semibold">{message.name}</h2>
                  <p className="break-words text-xs text-muted">
                    {message.email} · {formatDate(message.createdAt)}
                  </p>
                </div>
                <a
                  href={`mailto:${encodeURIComponent(message.email)}?subject=${encodeURIComponent("Your message on my portfolio")}`}
                  className="icon-link shrink-0"
                  aria-label={`Reply to ${message.name}`}
                >
                  <Mail className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  className="icon-link shrink-0 hover:text-danger disabled:opacity-30"
                  aria-label={`Delete the message from ${message.name}`}
                  disabled={isBusy}
                  onClick={() => remove(message)}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 whitespace-pre-line break-words">
                {message.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
