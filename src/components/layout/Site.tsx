import { profile } from "@/content/profile";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Content";
import { DesktopNav, MobileNav } from "./Navigation";
import { ThemeToggle } from "./ThemeToggle";

function BrandMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M2 22l4 4 5-5V6M16 26V6h7a5 5 0 0 1 0 10h-7l12 10" stroke="currentColor" strokeWidth="3.5" />
      <path d="M1 6h5" stroke="var(--accent)" strokeWidth="3.5" />
    </svg>
  );
}

export function Header() {
  return (
    <header id="top" className="relative z-10 border-b border-divider">
      <Container>
        <div className="flex h-16 items-center gap-2 md:h-20 md:gap-6">
          <Link href="/" aria-label={profile.name + " home"} className="mr-auto flex min-h-11 items-center gap-2.5 text-lg font-semibold tracking-tight">
            <BrandMark /> {profile.name}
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
        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <span className="flex items-center gap-3"><BrandMark /> © {profile.name}</span>
          <Link href="/contact" className="mr-auto ml-4 hidden items-center gap-1 text-ink hover:text-accent md:flex md:min-h-11">
            Contact <ArrowUpRight size={15} aria-hidden />
          </Link>
          <SocialLinks email={profile.email} linkedinUrl={profile.linkedinUrl} githubUrl={profile.githubUrl} />
          <a href="#top" className="flex min-h-11 items-center gap-2 hover:text-accent">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  );
}
