import ResetForm from "@/src/components/admin/ResetForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "New password",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ResetForm />;
}
