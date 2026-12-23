"use client";

import { DASHBOARD_PATH } from "@/src/config/admin-forms";
import { ApiError, resetPassword } from "@/src/lib/admin-api";
import { useSubmit } from "@/src/lib/use-submit";
import { useState } from "react";
import AuthCard, { AuthField, AuthSubmit } from "./AuthCard";

/** Opened with the link from the "Forgot password" email. */
export default function ResetForm() {
  const [isDone, setIsDone] = useState(false);
  const { error, isBusy, onSubmit } = useSubmit(async (form) => {
    const password = String(form.get("password"));
    if (password !== form.get("repeat")) {
      throw new ApiError("The two passwords are not the same", 400);
    }
    // Comes after the # in the link, so it is never sent to a server log.
    await resetPassword(window.location.hash.slice(1), password);
    setIsDone(true);
  });

  if (isDone) {
    return (
      <AuthCard
        title="Password changed"
        note="Every device was logged out. Log in with the new password."
      >
        <a href={DASHBOARD_PATH} className="primary-action mt-5 w-full">
          Go to login
        </a>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="New password"
      note="Use at least 12 characters, and nothing that others can find out about you."
    >
      <form onSubmit={onSubmit}>
        <AuthField
          id="new-password"
          label="New password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={12}
          maxLength={72}
        />
        <AuthField
          id="repeat-password"
          label="Repeat it"
          name="repeat"
          type="password"
          autoComplete="new-password"
        />
        <AuthSubmit error={error} isBusy={isBusy}>
          Save password
        </AuthSubmit>
      </form>
    </AuthCard>
  );
}
