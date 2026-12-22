import ItemPage from "@/src/components/admin/ItemForm";
import { contentForms } from "@/src/config/admin-forms";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;
  if (!Object.keys(contentForms).includes(type)) notFound();

  return <ItemPage key={id} type={type} id={id} />;
}
