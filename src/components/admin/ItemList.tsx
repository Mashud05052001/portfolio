"use client";

import {
  contentForms,
  DASHBOARD_PATH,
  TValues,
} from "@/src/config/admin-forms";
import { api, getErrorMessage, publish, useApi } from "@/src/lib/admin-api";
import { moveItem } from "@/src/lib/form-values";
import { useUnsavedWarning } from "@/src/lib/use-admin-form";
import { Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import LoadState from "./LoadState";
import MoveButtons from "./MoveButtons";

type TItem = TValues & { _id: string };
type TList = { data: TItem[] };

export default function ItemList({ type }: { type: string }) {
  const { plural, singular, titleField, detailField } = contentForms[type];
  const saved = useApi<TList>(`${type}?limit=100&sort=order`);
  const deleted = useApi<TList>(
    `${type}?limit=100&sort=-updatedAt&isDeleted=true`,
  );
  const [items, setItems] = useState<TItem[]>([]);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    if (saved.data) setItems(saved.data.data);
  }, [saved.data]);

  const getIds = (list: TItem[] = []) => list.map(({ _id }) => _id);
  const getTitle = (item: TItem) => String(item[titleField]);
  const savedIds = getIds(saved.data?.data);
  const isMoved =
    items.length === savedIds.length &&
    getIds(items).join() !== savedIds.join();
  useUnsavedWarning(isMoved);

  /** Runs a change, then shows the list as the server has it now. */
  const run = async (
    message: string,
    change: () => Promise<unknown>,
    action?: { label: string; onClick: () => void },
  ) => {
    setIsBusy(true);
    try {
      await change();
      await publish(message, action);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      await Promise.all([saved.reload(), deleted.reload()]);
      setIsBusy(false);
    }
  };

  const saveOrder = (ids: string[]) => api("PATCH", `${type}/order`, { ids });

  const restore = (item: TItem, oldOrder?: string[]) =>
    run(`${getTitle(item)} is back`, async () => {
      await api("PATCH", `${type}/${item._id}/restore`);
      // It returns at the end. If the list has changed meanwhile, that's fine.
      if (oldOrder) await saveOrder(oldOrder).catch(() => {});
    });

  const removeForever = (item: TItem) => {
    if (!window.confirm(`Delete ${getTitle(item)} forever?`)) return;

    run(`${getTitle(item)} deleted forever`, () =>
      api("DELETE", `${type}/${item._id}/forever`),
    );
  };

  const remove = (item: TItem) =>
    run(
      `${getTitle(item)} deleted`,
      () => api("DELETE", `${type}/${item._id}`),
      { label: "Undo", onClick: () => restore(item, savedIds) },
    );

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">{plural}</h1>
        <Link href={`${DASHBOARD_PATH}/${type}/new`} className="primary-action">
          <Plus className="h-4 w-4" />
          Add {singular}
        </Link>
      </div>

      {!saved.data ? (
        <LoadState error={saved.error} onRetry={saved.reload} />
      ) : items.length === 0 ? (
        <p className="text-muted">
          Nothing here yet. The website hides this section while it is empty.
        </p>
      ) : (
        <ul className="border-b border-line">
          {items.map((item, index) => (
            <li
              key={item._id}
              className="flex items-center border-t border-line py-1.5"
            >
              <Link
                href={`${DASHBOARD_PATH}/${type}/${item._id}`}
                className="group mr-auto min-w-0 flex-1 py-0.5 pr-3"
              >
                <span className="block text-sm font-semibold group-hover:text-visual">
                  {getTitle(item)}
                </span>
                {detailField && (
                  <span className="block truncate text-xs text-muted">
                    {String(item[detailField])}
                  </span>
                )}
              </Link>
              <MoveButtons
                name={getTitle(item)}
                index={index}
                count={items.length}
                onMove={(step) => setItems(moveItem(items, index, step))}
              />
              <button
                type="button"
                className="icon-link shrink-0 hover:text-danger disabled:opacity-30"
                aria-label={`Delete ${getTitle(item)}`}
                disabled={isBusy || isMoved}
                onClick={() => remove(item)}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {isMoved && (
        <div className="sticky bottom-0 mt-3 flex flex-wrap items-center gap-2 border-t border-line bg-bg py-2.5">
          <button
            type="button"
            className="primary-action disabled:opacity-60"
            disabled={isBusy}
            onClick={() => run("Order saved", () => saveOrder(getIds(items)))}
          >
            {isBusy ? "Saving…" : "Save order"}
          </button>
          <button
            type="button"
            className="secondary-action"
            disabled={isBusy}
            onClick={() => setItems(saved.data?.data ?? [])}
          >
            Cancel
          </button>
        </div>
      )}

      {deleted.data && deleted.data.data.length > 0 && (
        <details className="mt-6 text-sm">
          <summary className="cursor-pointer text-muted hover:text-fg">
            Deleted ({deleted.data.data.length})
          </summary>
          <ul className="mt-3 border-b border-line">
            {deleted.data.data.map((item) => (
              <li
                key={item._id}
                className="flex items-center gap-1 border-t border-line py-1.5"
              >
                <span className="mr-auto min-w-0 truncate">
                  {getTitle(item)}
                </span>
                <button
                  type="button"
                  aria-label={`Restore ${getTitle(item)}`}
                  className="secondary-action"
                  disabled={isBusy || isMoved}
                  onClick={() => restore(item)}
                >
                  Restore
                </button>
                <button
                  type="button"
                  className="icon-link shrink-0 hover:text-danger disabled:opacity-30"
                  aria-label={`Delete ${getTitle(item)} forever`}
                  disabled={isBusy || isMoved}
                  onClick={() => removeForever(item)}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}
