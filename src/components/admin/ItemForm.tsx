"use client";

import { contentForms, TValues } from "@/src/config/admin-forms";
import { api, publish, useApi } from "@/src/lib/admin-api";
import { toFormValues, toRequestData } from "@/src/lib/form-values";
import { useAdminForm, useUnsavedWarning } from "@/src/lib/use-admin-form";
import { ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import BackLink from "../shared/BackLink";
import FileButton, { IMAGE_TYPES } from "./FileButton";
import { FormFields } from "./FormField";
import LoadState from "./LoadState";
import SaveBar from "./SaveBar";

type TProps = { type: string; item?: TValues };

/** The form for a new item, or for an existing one when `item` is given. */
export function ItemForm({ type, item }: TProps) {
  const { fields, singular, titleField, hasImage, pagePath } =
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
    if (!item) router.push(`/admin/${type}`);
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-bold">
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
        className="space-y-5"
      >
        {hasImage && (
          <div>
            <p className="mb-2 text-sm font-semibold">Image</p>
            {(preview ?? image) && (
              // A plain image, because a chosen file is not on a server yet.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview ?? image}
                alt="How it looks now"
                className="mb-3 aspect-video w-full max-w-sm rounded-xl border border-line object-cover object-top"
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
  return (
    <>
      <BackLink href={`/admin/${type}`} text={contentForms[type].plural} />
      {id === "new" ? (
        <ItemForm type={type} />
      ) : (
        <LoadedItemForm type={type} id={id} />
      )}
    </>
  );
}
