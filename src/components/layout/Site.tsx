import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Content";
import { DesktopNav, MobileNav } from "./Navigation";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header id="top" className="relative border-b border-divider">
      <Container>
        <div className="flex h-16 items-center gap-2 md:h-20 md:gap-6">
          <Link href="/" aria-label="Jatin Rana home" className="mr-auto flex min-h-11 items-center text-2xl font-bold tracking-tighter">
            JR<span className="text-accent">.</span>
          </Link>
          <DesktopNav />
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}

type Profiles = { email?: string; linkedinUrl?: string; githubUrl?: string };

export function SocialLinks({ email, linkedinUrl, githubUrl }: Profiles) {
  const links = [
    ["Email", email && `mailto:${email}`],
    ["LinkedIn", linkedinUrl],
    ["GitHub", githubUrl],
  ];
  if (!links.some(([, url]) => url)) return null;

  return (
    <nav aria-label="Contact links" className="flex flex-wrap gap-x-4">
      {links.map(([name, url]) => url ? (
        <a key={name} href={url} className="flex min-h-11 items-center gap-1 text-accent underline underline-offset-4">
          {name} <ArrowUpRight size={16} aria-hidden />
        </a>
      ) : null)}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-divider text-sm text-muted">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <span>© Jatin Rana</span>
          <SocialLinks />
          <a href="#top" className="flex min-h-11 items-center gap-2 hover:text-accent">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  );
}
