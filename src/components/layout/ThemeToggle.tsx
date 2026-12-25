"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Actions";

function subscribe(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const light = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );

  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The theme still works for this document when storage is blocked.
    }
  }

  return (
    <Button variant="icon" aria-label="Light mode" aria-pressed={light} onClick={toggle}>
      <Sun className="dark-only" size={20} aria-hidden />
      <Moon className="light-only hidden" size={20} aria-hidden />
    </Button>
  );
}
