import { LiveClock } from "./LiveClock";

export function Hero() {
  return (
    <section className="relative z-10 border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 pt-16 lg:pt-24 pb-20 lg:pb-28">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
          {/* Left margin metadata */}
          <aside className="hidden lg:block col-span-2 pt-2 stagger">
            <div className="label mb-2">filed under</div>
            <div className="font-mono text-[12.5px] text-[var(--paper-dim)] leading-relaxed mb-6">
              §00 / index
              <br />
              <span className="text-[var(--paper-faint)]">edition i</span>
            </div>
            <div className="label mb-2">issn</div>
            <div className="font-mono text-[12.5px] text-[var(--paper-dim)] mb-6">
              0451—2026
            </div>
            <div className="label mb-2">terminal</div>
            <div className="font-mono text-[12.5px] text-[var(--paper-dim)]">
              <LiveClock />
            </div>
          </aside>

          {/* Main hero */}
          <div className="col-span-12 lg:col-span-8 stagger">
            <div className="flex items-center gap-3 mb-7">
              <span className="dot bg-[var(--amber)] blink" />
              <span className="label label-amber">DISPATCH · 01</span>
              <span className="label">Seattle, WA · 47.6N</span>
            </div>

            <h1 className="headline text-[44px] sm:text-[58px] md:text-[78px] lg:text-[96px] xl:text-[112px] mb-8">
              Builds the <em>plumbing</em>
              <br />
              other teams build on.
            </h1>

            <p className="font-serif text-[19px] md:text-[22px] leading-[1.55] text-[var(--paper-dim)] max-w-[60ch] mb-9">
              Suprabath Chakilam is a Senior Product Manager who spends his days&nbsp;
              <span className="text-[var(--paper)]">turning frontier-AI primitives into platforms</span>
              &nbsp;— gateways, agent registries, RAG, evals — that the rest of the company can ship on top of, safely and at scale.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href="#case-studies" className="tag tag-active hover:bg-[var(--amber)] hover:text-[var(--bg)] transition-colors cursor-pointer">
                <span className="dot bg-[var(--amber)]" /> read 03 case studies
              </a>
              <a href="mailto:chakilamsuprabath@gmail.com" className="tag hover:text-[var(--paper)] transition-colors">
                ↳ chakilamsuprabath@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/suprabath-chakilam/" target="_blank" rel="noreferrer" className="tag hover:text-[var(--paper)] transition-colors">
                ↗ linkedin
              </a>
            </div>
          </div>

          {/* Right margin telemetry */}
          <aside className="hidden lg:block col-span-2 pt-2 stagger">
            <div className="label mb-2">telemetry</div>
            <ul className="font-mono text-[12px] space-y-2 text-[var(--paper-dim)]">
              <li className="flex justify-between gap-2"><span>agents.ga</span><span className="text-[var(--paper)]">5</span></li>
              <li className="flex justify-between gap-2"><span>exp/yr</span><span className="text-[var(--paper)]">800+</span></li>
              <li className="flex justify-between gap-2"><span>saved</span><span className="text-[var(--paper)]">$1.5M</span></li>
              <li className="flex justify-between gap-2"><span>tickets</span><span className="text-[var(--paper)]">−70%</span></li>
              <li className="flex justify-between gap-2"><span>tts.insight</span><span className="text-[var(--paper)]">−40%</span></li>
              <li className="flex justify-between gap-2"><span>api.usage</span><span className="text-[var(--paper)]">+30%</span></li>
            </ul>
            <div className="label mt-7 mb-2">currently</div>
            <p className="font-mono text-[12px] text-[var(--paper-dim)] leading-snug">
              Leading the Agentic AI Platform at Remitly · MCP Gateway · agent registry · RAG · experimentation.
            </p>
          </aside>
        </div>

        {/* Bottom rail */}
        <div className="mt-14 lg:mt-20 grid grid-cols-12 gap-4 items-end border-t border-[var(--rule)] pt-6">
          <div className="col-span-12 md:col-span-3">
            <div className="label mb-1.5">discipline</div>
            <div className="text-[var(--paper)] font-serif text-[18px]">AI Platforms · Agentic · DevTools</div>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="label mb-1.5">tenure</div>
            <div className="text-[var(--paper)] font-serif text-[18px]">7+ years</div>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="label mb-1.5">currently</div>
            <div className="text-[var(--paper)] font-serif text-[18px]">Remitly · Seattle</div>
          </div>
          <div className="col-span-12 md:col-span-3 md:text-right">
            <div className="label mb-1.5">status</div>
            <div className="text-[var(--sage)] font-serif text-[18px]">Open to Senior+ PM roles</div>
          </div>
        </div>
      </div>
    </section>
  );
}
