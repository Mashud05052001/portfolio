import { getErrorMessage, login } from "@/src/lib/admin-api";
import { FormEvent, useState } from "react";
import Logo from "../shared/Logo";

type TProps = { note?: string; onLogin: () => void };

export default function LoginForm({ note, onLogin }: TProps) {
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setIsBusy(true);
    setError("");
    try {
      await login(String(form.get("email")), String(form.get("password")));
      onLogin();
    } catch (failure) {
      setError(getErrorMessage(failure));
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-5">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-3xl border border-line bg-surface p-6 sm:p-8"
      >
        <Logo className="h-7 w-auto" />
        <h1 className="mt-6 font-display text-3xl font-bold">Log in</h1>
        {note && <p className="mt-2 text-muted">{note}</p>}
        <label
          htmlFor="login-email"
          className="mb-2 mt-6 block text-sm font-semibold"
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
          className="mb-2 mt-5 block text-sm font-semibold"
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
        <p role="alert" className="mt-3 min-h-6 text-sm text-danger">
          {error}
        </p>
        <button
          type="submit"
          disabled={isBusy}
          className="primary-action mt-3 w-full disabled:opacity-60"
        >
          {isBusy ? "Logging in…" : "Log in"}
        </button>
      </form>
    </main>
  );
}
