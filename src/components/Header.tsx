import Link from "next/link";
import { LiveClock } from "./LiveClock";

export function Header() {
  return (
    <header className="relative z-10 border-b border-[var(--rule)] backdrop-blur-[2px]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="dot bg-[var(--amber)] blink" />
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--paper)] group-hover:text-[var(--amber)] transition-colors">
            sc / system
          </span>
          <span className="hidden md:inline label">v1.0 · build 0427</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          <a href="#about" className="label hover:text-[var(--paper)] transition-colors">§01 About</a>
          <a href="#work" className="label hover:text-[var(--paper)] transition-colors">§02 Work</a>
          <a href="#case-studies" className="label hover:text-[var(--paper)] transition-colors">§03 Case&nbsp;Studies</a>
          <a href="#capabilities" className="label hover:text-[var(--paper)] transition-colors">§04 Capabilities</a>
          <a href="#contact" className="label hover:text-[var(--paper)] transition-colors">§05 Contact</a>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <span className="dot bg-[var(--sage)]" />
          <span className="label">Open · Senior PM roles</span>
          <span className="hidden xl:inline label-amber label">·</span>
          <span className="hidden xl:inline"><LiveClock /></span>
        </div>
      </div>
    </header>
  );
}
