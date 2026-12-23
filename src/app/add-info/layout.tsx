import AdminShell from "@/src/components/admin/AdminShell";
import DashboardTheme from "@/src/components/admin/DashboardTheme";
import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardTheme>
      <AdminShell>{children}</AdminShell>
    </DashboardTheme>
  );
}
