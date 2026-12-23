import { startLogin } from "@/src/lib/admin-api";
import { useSubmit } from "@/src/lib/use-submit";
import { useCallback, useState } from "react";
import AuthCard, { AuthField, AuthSubmit } from "./AuthCard";
import CodeForm from "./CodeForm";
import ForgotForm from "./ForgotForm";

type TProps = {
  note?: string;
  /** Receives the time at which the session ends. */
  onLogin: (endsAt: number) => void;
};

export default function LoginForm({
  note = "You stay logged in for one hour.",
  onLogin,
}: TProps) {
  const [step, setStep] = useState<"password" | "code" | "forgot">("password");
  const [codeEndsAt, setCodeEndsAt] = useState(0);
  const showPassword = useCallback(() => setStep("password"), []);

  const { error, isBusy, onSubmit } = useSubmit(async (form) => {
    setCodeEndsAt(
      await startLogin(String(form.get("email")), String(form.get("password"))),
    );
    setStep("code");
  });

  return (
    <>
      {step === "code" && (
        <CodeForm endsAt={codeEndsAt} onLogin={onLogin} onBack={showPassword} />
      )}
      {step === "forgot" && <ForgotForm onBack={showPassword} />}
      {/* Stays in place while hidden, so a new code needs no typing. */}
      <div hidden={step !== "password"}>
        <AuthCard title="Log in" note={note}>
          <form onSubmit={onSubmit}>
            <AuthField
              id="login-email"
              label="Email"
              name="email"
              type="email"
              autoComplete="username"
            />
            <AuthField
              id="login-password"
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
            />
            <AuthSubmit error={error} isBusy={isBusy}>
              Log in
            </AuthSubmit>
          </form>
          <button
            type="button"
            className="mt-4 text-sm text-muted underline hover:text-fg"
            onClick={() => setStep("forgot")}
          >
            Forgot password?
          </button>
        </AuthCard>
      </div>
    </>
  );
}
