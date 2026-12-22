import ItemList from "@/src/components/admin/ItemList";
import { contentForms } from "@/src/config/admin-forms";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(contentForms).map((type) => ({ type }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;

  return <ItemList key={type} type={type} />;
}
