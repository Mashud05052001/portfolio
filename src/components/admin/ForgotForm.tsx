import { requestReset } from "@/src/lib/admin-api";
import { useSubmit } from "@/src/lib/use-submit";
import { useState } from "react";
import AuthCard, { AuthField, AuthSubmit } from "./AuthCard";

export default function ForgotForm({ onBack }: { onBack: () => void }) {
  const [isSent, setIsSent] = useState(false);
  const { error, isBusy, onSubmit } = useSubmit(async (form) => {
    await requestReset(String(form.get("email")));
    setIsSent(true);
  });

  return (
    <AuthCard
      title={isSent ? "Check your email" : "Forgot password?"}
      note={
        isSent
          ? "If this is the email of the admin, a link is on its way. It works for 15 minutes."
          : "We send a link to the email of the admin. There you choose a new password."
      }
    >
      {!isSent && (
        <form onSubmit={onSubmit}>
          <AuthField
            id="forgot-email"
            label="Email"
            name="email"
            type="email"
            autoComplete="username"
            isFirst
          />
          <AuthSubmit error={error} isBusy={isBusy}>
            Send link
          </AuthSubmit>
        </form>
      )}
      <button
        type="button"
        className="mt-4 text-sm text-muted underline hover:text-fg"
        onClick={onBack}
      >
        Back to login
      </button>
    </AuthCard>
  );
}
