"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef } from "react";

const routes = ["Home", "Projects", "Experience", "About", "Contact"];

function Links({ close }: { close?: () => void }) {
  const current = useSelectedLayoutSegment();
  return routes.map((label) => {
    const segment = label === "Home" ? null : label.toLowerCase();
    return (
      <Link
        key={label}
        href={`/${segment ?? ""}`}
        aria-current={current === segment ? "page" : undefined}
        onClick={close}
        className="flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
      >
        {label}
      </Link>
    );
  });
}

export function DesktopNav() {
  return (
    <nav aria-label="Main" className="hidden items-center gap-6 md:flex lg:gap-8">
      <Links />
    </nav>
  );
}

export function MobileNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details
      ref={menu}
      className="group md:hidden"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          close();
          menu.current?.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="flex size-11 items-center justify-center rounded-control hover:bg-surface">
        <span className="sr-only">Navigation menu</span>
        <Menu className="group-open:hidden" aria-hidden />
        <X className="hidden group-open:block" aria-hidden />
      </summary>
      <nav aria-label="Main" className="absolute inset-x-0 top-full z-10 border-y border-divider bg-canvas px-4 py-4">
        <Links close={close} />
      </nav>
    </details>
  );
}
