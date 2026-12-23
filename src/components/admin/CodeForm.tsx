import { confirmLogin } from "@/src/lib/admin-api";
import { useSubmit } from "@/src/lib/use-submit";
import { useEffect, useState } from "react";
import AuthCard, { AuthField, AuthSubmit } from "./AuthCard";

const CODE_LENGTH = 6;

const getSecondsLeft = (endsAt: number) =>
  Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));

type TProps = {
  /** The time at which the code stops working. */
  endsAt: number;
  onLogin: (endsAt: number) => void;
  onBack: () => void;
};

/** The second step of the login: the code from the email. */
export default function CodeForm({ endsAt, onLogin, onBack }: TProps) {
  const [seconds, setSeconds] = useState(() => getSecondsLeft(endsAt));
  const { error, isBusy, onSubmit } = useSubmit(async (form) =>
    onLogin(await confirmLogin(String(form.get("code")))),
  );

  useEffect(() => {
    const timer = setInterval(() => setSeconds(getSecondsLeft(endsAt)), 500);
    return () => clearInterval(timer);
  }, [endsAt]);

  if (seconds === 0 && !isBusy) {
    return (
      <AuthCard
        title="The minute is over"
        note="The code no longer works. Log in again to get a new one."
      >
        <button
          type="button"
          className="primary-action mt-5 w-full"
          onClick={onBack}
        >
          Back to login
        </button>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Check your email"
      note={`Enter the code we sent you. It works for ${seconds} more ${seconds === 1 ? "second" : "seconds"}.`}
    >
      <form onSubmit={onSubmit}>
        <AuthField
          id="login-code"
          label="Code"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          isFirst
          pattern={`[0-9]{${CODE_LENGTH}}`}
          title={`The ${CODE_LENGTH} numbers from the email`}
          maxLength={CODE_LENGTH}
          className="text-center text-2xl tracking-[0.4em]"
          onChange={({ currentTarget: { value, form } }) => {
            if (value.length === CODE_LENGTH) form?.requestSubmit();
          }}
        />
        <AuthSubmit error={error} isBusy={isBusy}>
          Open dashboard
        </AuthSubmit>
      </form>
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
