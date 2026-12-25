import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TechnologyLabel } from "./Content";

export function ProjectPreview() {
  return (
    <Link href="/projects/stockflow" className="group mt-6 flex items-center justify-between gap-4 border-y border-divider py-6 md:py-8">
      <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-8">
        <span className="text-2xl font-semibold tracking-tight group-hover:text-accent">StockFlow</span>
        <span className="text-muted">Inventory management system</span>
        <TechnologyLabel>Laravel</TechnologyLabel>
      </div>
      <ArrowUpRight className="shrink-0 text-accent" aria-hidden />
    </Link>
  );
}
