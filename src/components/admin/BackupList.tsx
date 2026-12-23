"use client";

import { api, getErrorMessage, publish, useApi } from "@/src/lib/admin-api";
import { formatDate } from "@/src/lib/format-date";
import { Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import LoadState from "./LoadState";

type TBackup = { name: string; createdAt: string; bytes: number };

export default function BackupList() {
  const { data, error, reload } = useApi<TBackup[]>("backup");
  const [isBusy, setIsBusy] = useState(false);

  const run = async (change: () => Promise<unknown>) => {
    setIsBusy(true);
    try {
      await change();
    } catch (failure) {
      toast.error(getErrorMessage(failure));
    } finally {
      await reload();
      setIsBusy(false);
    }
  };

  const create = () =>
    run(async () => {
      await api("POST", "backup");
      toast.success("Backup saved");
    });

  const restore = ({ name, createdAt }: TBackup) => {
    const date = formatDate(createdAt);
    const isSure = window.confirm(
      `Bring all content back to how it was on ${date}? The content of now is saved as a backup first.`,
    );
    if (!isSure) return;

    run(async () => {
      await api("POST", "backup/restore", { name });
      await publish(`Content of ${date} is back`);
    });
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">Backups</h1>
        <button
          type="button"
          className="primary-action disabled:opacity-60"
          disabled={isBusy || !data}
          onClick={create}
        >
          <Save className="h-4 w-4" />
          {isBusy ? "Working…" : "Back up now"}
        </button>
      </div>
      <p className="mb-4 mt-1 text-sm text-muted">
        All content and the resume are saved every night. The newest 30 backups
        are kept.
      </p>
      {!data ? (
        <LoadState error={error} onRetry={reload} />
      ) : data.length === 0 ? (
        <p className="text-sm text-muted">No backups yet.</p>
      ) : (
        <ul className="border-b border-line">
          {data.map((backup) => (
            <li
              key={backup.name}
              className="flex items-center justify-between gap-4 border-t border-line py-1.5 text-sm"
            >
              <span>
                {formatDate(backup.createdAt)}
                <span className="ml-2 text-xs text-muted">
                  {Math.ceil(backup.bytes / 1024)} KB
                </span>
              </span>
              <button
                type="button"
                className="secondary-action disabled:opacity-60"
                aria-label={`Restore the backup of ${formatDate(backup.createdAt)}`}
                disabled={isBusy}
                onClick={() => restore(backup)}
              >
                Restore
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
