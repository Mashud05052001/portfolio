"use client";

import { contentForms, DASHBOARD_PATH } from "@/src/config/admin-forms";
import {
  api,
  ApiError,
  getErrorMessage,
  onSessionEnd,
  refreshSession,
} from "@/src/lib/admin-api";
import clsx from "clsx";
import { ExternalLink, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import Logo from "../shared/Logo";
import ThemeToggle from "../shared/ThemeToggle";
import LoadState from "./LoadState";
import LoginForm from "./LoginForm";
import SessionTimer from "./SessionTimer";

const navItems = [
  { href: DASHBOARD_PATH, label: "Profile" },
  { href: `${DASHBOARD_PATH}/sections`, label: "Page sections" },
  ...Object.entries(contentForms).map(([type, { plural }]) => ({
    href: `${DASHBOARD_PATH}/${type}`,
    label: plural,
  })),
  { href: `${DASHBOARD_PATH}/messages`, label: "Messages" },
  { href: `${DASHBOARD_PATH}/backups`, label: "Backups" },
];

/** `ended` is a session that ran out while the dashboard was open. */
type TSession = "checking" | "loggedOut" | "loggedIn" | "ended";

export default function AdminShell({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<TSession>("checking");
  const [endsAt, setEndsAt] = useState(0);
  const [error, setError] = useState<ApiError>();
  const pathname = usePathname();

  const start = (end: number) => {
    setEndsAt(end);
    setSession("loggedIn");
  };
  const end = useCallback(() => setSession("ended"), []);

  const checkSession = useCallback(async () => {
    setError(undefined);
    try {
      const end = await refreshSession();
      if (end) start(end);
      else setSession("loggedOut");
    } catch (failure) {
      setError(failure as ApiError);
    }
  }, []);

  useEffect(() => {
    onSessionEnd(end);
    checkSession();
  }, [checkSession, end]);

  const logOut = async () => {
    try {
      await api("POST", "auth/logout");
    } catch (failure) {
      // A session that is already over needs no logout.
      if (!(failure instanceof ApiError) || failure.status !== 401) {
        toast.error(getErrorMessage(failure));
        return;
      }
    }
    window.location.assign(DASHBOARD_PATH);
  };

  if (session === "checking") {
    return (
      <main className="dashboard section-container py-6">
        <LoadState error={error} onRetry={checkSession} />
      </main>
    );
  }
  if (session === "loggedOut") {
    return <LoginForm onLogin={start} />;
  }

  return (
    <>
      {session === "ended" && (
        <LoginForm
          note="Your login has ended. Log in again to continue. What you typed is still there."
          onLogin={start}
        />
      )}
      {/* Stays in place while hidden, so unsaved text is not lost. */}
      <div hidden={session === "ended"} className="dashboard">
        <header className="border-b border-line">
          <div className="section-container flex h-14 items-center gap-1">
            <Link
              href={DASHBOARD_PATH}
              aria-label="Dashboard"
              className="mr-auto"
            >
              <Logo className="h-5 w-auto" />
            </Link>
            {session === "loggedIn" && (
              <SessionTimer endsAt={endsAt} onEnd={end} />
            )}
            <ThemeToggle />
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              aria-label="View website"
              className="icon-link sm:w-auto sm:gap-2 sm:px-3 sm:text-sm sm:font-semibold"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">View website</span>
            </a>
            <button
              type="button"
              aria-label="Log out"
              onClick={logOut}
              className="icon-link sm:w-auto sm:gap-2 sm:px-3 sm:text-sm sm:font-semibold"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </header>
        <div className="section-container grid gap-5 py-4 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-8 lg:py-6">
          <nav aria-label="Dashboard">
            <ul className="flex flex-wrap gap-0.5 lg:sticky lg:top-6 lg:flex-col">
              {navItems.map(({ href, label }) => {
                const isActive =
                  pathname === href ||
                  (href !== DASHBOARD_PATH && pathname.startsWith(`${href}/`));

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={clsx(
                        "block rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-fg text-bg"
                          : "text-muted hover:bg-surface hover:text-fg",
                      )}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </>
  );
}
