import { LiveClock } from "./LiveClock";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-[var(--rule)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5">
          <div className="label mb-3">colophon</div>
          <p className="text-sm text-[var(--paper-dim)] leading-relaxed max-w-md">
            Set in <em className="text-[var(--paper)]">Newsreader</em> by Production Type and{" "}
            <em className="text-[var(--paper)]">IBM Plex Mono</em>. Built with Next.js, Tailwind, and a stubborn
            preference for whitespace. No analytics. No cookies. No newsletter pop-up.
          </p>
        </div>
        <div className="md:col-span-3">
          <div className="label mb-3">elsewhere</div>
          <ul className="space-y-1.5 font-mono text-[12.5px]">
            <li>
              <a className="editorial" href="https://www.linkedin.com/in/suprabath-chakilam/" target="_blank" rel="noreferrer">
                linkedin/in/suprabath-chakilam ↗
              </a>
            </li>
            <li>
              <a className="editorial" href="mailto:chakilamsuprabath@gmail.com">chakilamsuprabath@gmail.com</a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4 md:text-right">
          <div className="label mb-3">status</div>
          <div className="flex md:justify-end items-center gap-2 mb-2">
            <span className="dot bg-[var(--sage)]" />
            <span className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[var(--paper-dim)]">
              200 · all systems nominal
            </span>
          </div>
          <div className="md:text-right"><LiveClock /></div>
        </div>
      </div>
      <div className="border-t border-[var(--rule-soft)]">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-4 flex items-center justify-between font-mono text-[10.5px] tracking-[0.18em] uppercase text-[var(--paper-faint)]">
          <span>© Suprabath Chakilam — Seattle, WA</span>
          <span>last touched · 2026.04.27</span>
        </div>
      </div>
    </footer>
  );
}
