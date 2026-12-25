import { notFound } from "next/navigation";
import { PageShell } from "@/components/ui/PageShell";

export const metadata = { title: "Project preview", robots: { index: false } };

export function generateStaticParams() {
  return [{ slug: "stockflow" }];
}

export default async function Project({ params }: PageProps<"/projects/[slug]">) {
  if ((await params).slug !== "stockflow") notFound();

  return (
    <PageShell
      title="StockFlow"
      message="A Laravel-based inventory management system. The engineering case study is in preparation."
    />
  );
}
