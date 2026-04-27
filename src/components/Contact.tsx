export function Contact() {
  return (
    <section id="contact" className="relative z-10">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-3 mb-8 lg:mb-0">
            <div className="label mb-3">§05</div>
            <div className="font-serif italic text-[var(--paper-dim)] text-[18px] leading-snug max-w-[24ch]">
              Contact — three ways in.
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <h2 className="headline text-[44px] md:text-[60px] lg:text-[80px] mb-7">
              Let&apos;s build <em>the next platform.</em>
            </h2>
            <p className="font-serif text-[18px] leading-[1.6] text-[var(--paper-dim)] mb-9 max-w-[55ch]">
              I&apos;m most excited by Senior or Senior+ PM roles where the work is{" "}
              <span className="text-[var(--paper)]">infrastructure for AI</span> — gateways, agents,
              evals, RAG, developer productivity. If that&apos;s your team&apos;s problem, I&apos;d like to
              hear about it.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:chakilamsuprabath@gmail.com"
                className="group flex items-baseline justify-between border-b border-[var(--rule)] py-4 hover:border-[var(--amber)] transition-colors"
              >
                <span className="font-serif text-[22px] md:text-[26px] text-[var(--paper)] group-hover:text-[var(--amber)] transition-colors">
                  chakilamsuprabath@gmail.com
                </span>
                <span className="font-mono text-[11.5px] tracking-[0.16em] uppercase text-[var(--paper-faint)] group-hover:text-[var(--amber)] transition-colors">
                  ↳ email
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/suprabath-chakilam/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline justify-between border-b border-[var(--rule)] py-4 hover:border-[var(--amber)] transition-colors"
              >
                <span className="font-serif text-[22px] md:text-[26px] text-[var(--paper)] group-hover:text-[var(--amber)] transition-colors">
                  linkedin.com/in/suprabath-chakilam
                </span>
                <span className="font-mono text-[11.5px] tracking-[0.16em] uppercase text-[var(--paper-faint)] group-hover:text-[var(--amber)] transition-colors">
                  ↗ linkedin
                </span>
              </a>
              <a
                href="tel:+12109990906"
                className="group flex items-baseline justify-between border-b border-[var(--rule)] py-4 hover:border-[var(--amber)] transition-colors"
              >
                <span className="font-serif text-[22px] md:text-[26px] text-[var(--paper)] group-hover:text-[var(--amber)] transition-colors">
                  (210) 999 — 0906
                </span>
                <span className="font-mono text-[11.5px] tracking-[0.16em] uppercase text-[var(--paper-faint)] group-hover:text-[var(--amber)] transition-colors">
                  ☏ phone
                </span>
              </a>
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-3 lg:pl-6 lg:border-l lg:border-[var(--rule)] mt-10 lg:mt-0">
            <div className="label mb-4">availability</div>
            <ul className="space-y-2 font-mono text-[13px] text-[var(--paper-dim)]">
              <li className="flex justify-between"><span>status</span><span className="text-[var(--sage)]">open</span></li>
              <li className="flex justify-between"><span>level</span><span className="text-[var(--paper)]">senior+</span></li>
              <li className="flex justify-between"><span>min · ttc</span><span className="text-[var(--paper)]">$250k</span></li>
              <li className="flex justify-between"><span>location</span><span className="text-[var(--paper)]">Seattle</span></li>
              <li className="flex justify-between"><span>remote</span><span className="text-[var(--paper)]">US, hybrid ok</span></li>
              <li className="flex justify-between"><span>visa</span><span className="text-[var(--paper)]">H-1B · PERM</span></li>
              <li className="flex justify-between"><span>start</span><span className="text-[var(--paper)]">negotiable</span></li>
            </ul>

            <div className="label mt-9 mb-3">looking for</div>
            <ul className="space-y-2 font-serif text-[15px] text-[var(--paper-dim)] leading-[1.5]">
              <li>· AI / GenAI platform PM</li>
              <li>· Agent infrastructure PM</li>
              <li>· Developer productivity PM</li>
              <li>· Experimentation / growth platform</li>
            </ul>

            <div className="label mt-9 mb-3">not looking for</div>
            <ul className="space-y-2 font-serif text-[15px] text-[var(--paper-faint)] leading-[1.5] italic">
              <li>· feature-shop PM roles</li>
              <li>· no-AI surface area</li>
              <li>· pure people-mgmt with no scope</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
