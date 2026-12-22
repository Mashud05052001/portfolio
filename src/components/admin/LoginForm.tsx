import { getErrorMessage, login } from "@/src/lib/admin-api";
import { FormEvent, useState } from "react";
import Logo from "../shared/Logo";

type TProps = {
  note?: string;
  /** Receives the time at which the session ends. */
  onLogin: (endsAt: number) => void;
};

export default function LoginForm({
  note = "You stay logged in for one hour.",
  onLogin,
}: TProps) {
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setIsBusy(true);
    setError("");
    try {
      onLogin(
        await login(String(form.get("email")), String(form.get("password"))),
      );
    } catch (failure) {
      setError(getErrorMessage(failure));
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <main className="dashboard flex min-h-screen items-center justify-center p-5">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6"
      >
        <Logo className="h-7 w-auto" />
        <h1 className="mt-5 font-display text-2xl font-bold">Log in</h1>
        <p className="mt-1 text-sm text-muted">{note}</p>
        <label
          htmlFor="login-email"
          className="mb-1 mt-4 block text-sm font-semibold"
        >
          Email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          className="field"
        />
        <label
          htmlFor="login-password"
          className="mb-1 mt-3 block text-sm font-semibold"
        >
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field"
        />
        <p role="alert" className="mt-2 min-h-5 text-sm text-danger">
          {error}
        </p>
        <button
          type="submit"
          disabled={isBusy}
          className="primary-action mt-2 w-full disabled:opacity-60"
        >
          {isBusy ? "Logging in…" : "Log in"}
        </button>
      </form>
    </main>
  );
}
