"use client";

import {
  contentForms,
  DASHBOARD_PATH,
  TValues,
} from "@/src/config/admin-forms";
import { api, publish, useApi } from "@/src/lib/admin-api";
import { toFormValues, toRequestData } from "@/src/lib/form-values";
import { useAdminForm, useUnsavedWarning } from "@/src/lib/use-admin-form";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import FileButton, { IMAGE_TYPES } from "./FileButton";
import { FormFields } from "./FormField";
import LoadState from "./LoadState";
import SaveBar from "./SaveBar";

type TProps = { type: string; item?: TValues };

/** The form for a new item, or for an existing one when `item` is given. */
export function ItemForm({ type, item }: TProps) {
  const { fields, plural, singular, titleField, hasImage, pagePath } =
    contentForms[type];
  const router = useRouter();
  const form = useAdminForm(toFormValues(fields, item));
  const [image, setImage] = useState(item?.image as string | undefined);
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState<string>();
  const isDirty = form.isDirty || Boolean(file);
  useUnsavedWarning(isDirty);

  useEffect(() => {
    if (!file) return setPreview(undefined);

    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const save = async (values: TValues) => {
    const data = toRequestData(fields, values);
    const body = new FormData();
    if (file) {
      body.append("file", file);
      body.append("data", JSON.stringify(data));
    }

    const saved = await api<TValues>(
      item ? "PATCH" : "POST",
      item ? `${type}/${item._id}` : type,
      file ? body : data,
    );
    setImage(saved.image as string | undefined);
    setFile(undefined);
    await publish(`${String(values[titleField]).trim()} saved`);
    if (!item) router.push(`${DASHBOARD_PATH}/${type}`);
  };

  return (
    <>
      <div className="mb-4 flex items-center gap-1">
        <Link
          href={`${DASHBOARD_PATH}/${type}`}
          aria-label={`Back to ${plural}`}
          className="icon-link -ml-2 shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="mr-auto font-display text-2xl font-bold">
          {item ? "Edit" : "Add"} {singular}
        </h1>
        {item && pagePath && (
          <a
            href={`${pagePath}/${item.slug}`}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            <ExternalLink className="h-4 w-4" />
            View page
          </a>
        )}
      </div>
      <form
        ref={form.formRef}
        onSubmit={form.submit(save)}
        noValidate
        className="field-grid"
      >
        {hasImage && (
          <div className="wide flex items-center gap-4">
            {(preview ?? image) && (
              // A plain image, because a chosen file is not on a server yet.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview ?? image}
                alt="How it looks now"
                className="aspect-video w-40 rounded-lg border border-line object-cover object-top"
              />
            )}
            <FileButton
              text={image || file ? "Change image" : "Choose image"}
              accept={IMAGE_TYPES}
              onSelect={setFile}
            />
          </div>
        )}
        <FormFields
          fields={fields}
          values={form.values}
          errors={form.errors}
          onChange={form.setValues}
        />
        <SaveBar text="Save" isDirty={isDirty} isSaving={form.isSaving} />
      </form>
    </>
  );
}

function LoadedItemForm({ type, id }: { type: string; id: string }) {
  const { data, error, reload } = useApi<TValues>(`${type}/${id}`);

  return data ? (
    <ItemForm type={type} item={data} />
  ) : (
    <LoadState error={error} onRetry={reload} />
  );
}

export default function ItemPage({ type, id }: { type: string; id: string }) {
  return id === "new" ? (
    <ItemForm type={type} />
  ) : (
    <LoadedItemForm type={type} id={id} />
  );
}
