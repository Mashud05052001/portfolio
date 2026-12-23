import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";
import {
  InputHTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import Logo from "../shared/Logo";

type TCardProps = { title: string; note: ReactNode; children: ReactNode };

/** The box around everything that happens before the dashboard opens. */
export default function AuthCard({ title, note, children }: TCardProps) {
  return (
    <main className="dashboard flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6">
        <Logo className="h-7 w-auto" />
        <h1 className="mt-5 font-display text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-sm text-muted">{note}</p>
        {children}
      </div>
    </main>
  );
}

type TFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  /** Puts the cursor here when the step opens. */
  isFirst?: boolean;
};

/** A password gets an eye button that shows what was typed. */
export function AuthField({
  id,
  label,
  isFirst,
  className,
  type,
  ...props
}: TFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const [isShown, setIsShown] = useState(false);
  const isPassword = type === "password";
  const Icon = isShown ? EyeOff : Eye;

  useEffect(() => {
    if (isFirst) input.current?.focus();
  }, [isFirst]);

  return (
    <>
      <label htmlFor={id} className="mb-1 mt-4 block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          ref={input}
          id={id}
          type={isShown ? "text" : type}
          required
          className={clsx(
            "field",
            isPassword && "pr-11 [&::-ms-reveal]:hidden",
            className,
          )}
          // Some browsers send visible text to an online spell checker.
          spellCheck={isPassword ? false : undefined}
          autoCapitalize={isPassword ? "none" : undefined}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={isShown ? "Hide password" : "Show password"}
            aria-controls={id}
            onClick={() => setIsShown(!isShown)}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-lg text-muted hover:text-fg"
          >
            <Icon className="h-4 w-4" />
          </button>
        )}
      </div>
    </>
  );
}

type TSubmitProps = { error: string; isBusy: boolean; children: ReactNode };

/** The button of a form, with room for its error message. */
export function AuthSubmit({ error, isBusy, children }: TSubmitProps) {
  return (
    <>
      <p role="alert" className="mt-2 min-h-5 text-sm text-danger">
        {error}
      </p>
      <button
        type="submit"
        disabled={isBusy}
        className="primary-action mt-2 w-full disabled:opacity-60"
      >
        {isBusy ? "One moment…" : children}
      </button>
    </>
  );
}
