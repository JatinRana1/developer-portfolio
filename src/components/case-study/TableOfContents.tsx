"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Heading } from "@/lib/projects";

export function TableOfContents({ sections }: { sections: Heading[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id));
    function update() {
      const above = nodes.filter((node) => node && node.getBoundingClientRect().top <= 64);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const hash = window.location.hash.slice(1);
      const target = nodes.find((node) => node && encodeURIComponent(node.id) === hash);
      const visibleTarget = target && target.getBoundingClientRect().top >= 0;
      if (atEnd && visibleTarget) setActive(target.id);
      else if (atEnd && window.scrollY > 0) setActive(sections[sections.length - 1].id);
      else setActive(above.at(-1)?.id ?? sections[0].id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  const rail = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = rail.current;
    const link = nav?.querySelector<HTMLElement>("div a[aria-current]");
    if (!nav || !link?.offsetHeight || nav.matches(":focus-within")) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < nav.scrollTop) nav.scrollTop = top;
    else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight;
  }, [active]);

  const links = sections.map(({ id, label }, index) => (
    <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}>
      <span className="font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>{label}
    </a>
  ));

  return (
    <nav ref={rail} className="contents-rail" aria-label="On this page">
      <details className="group lg:hidden">
        <summary className="eyebrow flex min-h-11 items-center justify-between">
          On this page <ChevronDown size={16} className="group-open:rotate-180" aria-hidden />
        </summary>
        {links}
      </details>
      <div className="hidden lg:block">
        <p className="eyebrow mb-4">On this page</p>
        {links}
      </div>
    </nav>
  );
}
