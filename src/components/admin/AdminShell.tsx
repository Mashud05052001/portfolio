"use client";

import { contentForms } from "@/src/config/admin-forms";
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

const navItems = [
  { href: "/admin", label: "Profile" },
  { href: "/admin/sections", label: "Page sections" },
  ...Object.entries(contentForms).map(([type, { plural }]) => ({
    href: `/admin/${type}`,
    label: plural,
  })),
];

/** `ended` is a session that ran out while the dashboard was open. */
type TSession = "checking" | "loggedOut" | "loggedIn" | "ended";

export default function AdminShell({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<TSession>("checking");
  const [error, setError] = useState<ApiError>();
  const pathname = usePathname();

  const checkSession = useCallback(async () => {
    setError(undefined);
    try {
      setSession((await refreshSession()) ? "loggedIn" : "loggedOut");
    } catch (failure) {
      setError(failure as ApiError);
    }
  }, []);

  useEffect(() => {
    onSessionEnd(() => setSession("ended"));
    checkSession();
  }, [checkSession]);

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
    window.location.assign("/admin");
  };

  if (session === "checking") {
    return (
      <main className="section-container py-16">
        <LoadState error={error} onRetry={checkSession} />
      </main>
    );
  }
  if (session === "loggedOut") {
    return <LoginForm onLogin={() => setSession("loggedIn")} />;
  }

  return (
    <>
      {session === "ended" && (
        <LoginForm
          note="Your session has ended. Log in again to continue. What you typed is still there."
          onLogin={() => setSession("loggedIn")}
        />
      )}
      {/* Stays in place while hidden, so unsaved text is not lost. */}
      <div hidden={session === "ended"}>
        <header className="border-b border-line">
          <div className="section-container flex h-[72px] items-center gap-1">
            <Link href="/admin" aria-label="Dashboard" className="mr-auto">
              <Logo className="h-6 w-auto" />
            </Link>
            <ThemeToggle />
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              aria-label="View website"
              className="icon-link sm:w-auto sm:gap-2 sm:px-4 sm:text-sm sm:font-semibold"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">View website</span>
            </a>
            <button
              type="button"
              aria-label="Log out"
              onClick={logOut}
              className="icon-link sm:w-auto sm:gap-2 sm:px-4 sm:text-sm sm:font-semibold"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </header>
        <div className="section-container grid gap-8 py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12 lg:py-10">
          <nav aria-label="Dashboard">
            <ul className="flex flex-wrap gap-1 lg:sticky lg:top-6 lg:flex-col">
              {navItems.map(({ href, label }) => {
                const isActive =
                  pathname === href ||
                  (href !== "/admin" && pathname.startsWith(`${href}/`));

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={clsx(
                        "block rounded-full px-4 py-2 text-sm font-medium transition-colors",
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
          <main className="min-w-0 max-w-3xl">{children}</main>
        </div>
      </div>
    </>
  );
}
