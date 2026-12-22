"use client";

import { profileForm, TValues } from "@/src/config/admin-forms";
import { api, getErrorMessage, publish, useApi } from "@/src/lib/admin-api";
import { toFormValues, toRequestData } from "@/src/lib/form-values";
import { useAdminForm, useUnsavedWarning } from "@/src/lib/use-admin-form";
import { TProfile } from "@/src/types";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import FileButton, { IMAGE_TYPES } from "./FileButton";
import { FormFields } from "./FormField";
import LoadState from "./LoadState";
import SaveBar from "./SaveBar";

const fields = profileForm.flatMap((group) => group.fields);

function ProfileFiles({ profile }: { profile: Partial<TProfile> }) {
  const [files, setFiles] = useState(profile);
  const [uploading, setUploading] = useState<"photo" | "resume">();

  const upload = async (kind: "photo" | "resume", file: File) => {
    const form = new FormData();
    form.append("file", file);

    setUploading(kind);
    try {
      setFiles(await api<TProfile>("PUT", `profile/${kind}`, form));
      await publish(kind === "photo" ? "Photo changed" : "Resume changed");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setUploading(undefined);
    }
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <section className="flex gap-3 rounded-xl border border-line p-3">
        {files.photo && (
          <Image
            src={files.photo}
            alt="Your current photo"
            width={72}
            height={90}
            className="h-[90px] w-[72px] shrink-0 rounded-lg bg-white object-cover object-top"
          />
        )}
        <div>
          <h2 className="text-sm font-semibold">Photo</h2>
          <p className="mb-2 text-sm text-muted">
            Best upright, with a white background.
          </p>
          <FileButton
            text="Change"
            accept={IMAGE_TYPES}
            isBusy={uploading === "photo"}
            onSelect={(file) => upload("photo", file)}
          />
        </div>
      </section>
      <section className="rounded-xl border border-line p-3">
        <h2 className="text-sm font-semibold">Resume</h2>
        <p className="mb-2 text-sm text-muted">
          A PDF.{" "}
          <a
            href={
              files.resumeUpdatedAt
                ? `/api/profile/resume?v=${Date.parse(files.resumeUpdatedAt)}`
                : "/resume.pdf"
            }
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            See the current one
          </a>
        </p>
        <FileButton
          text="Change"
          accept="application/pdf"
          isBusy={uploading === "resume"}
          onSelect={(file) => upload("resume", file)}
        />
      </section>
    </div>
  );
}

function ProfileText({ profile }: { profile: Partial<TProfile> }) {
  const form = useAdminForm(toFormValues(fields, profile as TValues));
  useUnsavedWarning(form.isDirty);

  const save = async (values: TValues) => {
    await api("PATCH", "profile", toRequestData(fields, values));
    await publish("Profile saved");
  };

  return (
    <form ref={form.formRef} onSubmit={form.submit(save)} noValidate>
      {profileForm.map((group) => (
        <section
          key={group.title}
          className="mt-3 rounded-xl border border-line p-3"
        >
          <h2 className="mb-3 font-display text-lg font-semibold">
            {group.title}
          </h2>
          <div className="field-grid">
            <FormFields
              fields={group.fields}
              values={form.values}
              errors={form.errors}
              onChange={form.setValues}
            />
          </div>
        </section>
      ))}
      <SaveBar
        text="Save profile"
        isDirty={form.isDirty}
        isSaving={form.isSaving}
      />
    </form>
  );
}

export default function ProfileForm() {
  const { data, error, reload } = useApi<TProfile>("profile");
  // A new database has no profile yet, so the form starts empty.
  const profile = data ?? (error?.status === 404 ? {} : undefined);

  return (
    <>
      <h1 className="mb-4 font-display text-2xl font-bold">Profile</h1>
      {profile ? (
        <>
          <ProfileFiles profile={profile} />
          <ProfileText profile={profile} />
        </>
      ) : (
        <LoadState error={error} onRetry={reload} />
      )}
    </>
  );
}
