import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";

/** Light or dark for the dashboard and its login, dark at first. */
export default function DashboardTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
    </ThemeProvider>
  );
}
