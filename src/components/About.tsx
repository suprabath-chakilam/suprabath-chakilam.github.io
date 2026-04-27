export function About() {
  return (
    <section id="about" className="relative z-10 border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-3 mb-8 lg:mb-0">
            <div className="label mb-3">§01</div>
            <div className="font-serif italic text-[var(--paper-dim)] text-[18px] leading-snug max-w-[24ch]">
              About — or, an operating manual.
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <p className="dropcap font-serif text-[19px] md:text-[22px] leading-[1.55] text-[var(--paper)] mb-6">
              I&apos;ve spent the last several years as a product manager building Applied AI at the edges
              of where it&apos;s actually shipped — APIs in production, agents serving real customers,
              platforms that other teams build on.
            </p>
            <p className="font-serif text-[18px] leading-[1.6] text-[var(--paper-dim)] mb-6">
              At <span className="text-[var(--paper)]">Symbl.ai</span> I led Applied AI &amp; API products
              for real-time conversational intelligence used by enterprise customers — Real-Time Agent Assist,
              Call Score, NLQ for analytics, observability, and the Web SDK. Drove API usage +30% and cut
              support tickets −70% by treating observability as a first-class product surface.
            </p>
            <p className="font-serif text-[18px] leading-[1.6] text-[var(--paper-dim)] mb-6">
              Now at <span className="text-[var(--paper)]">Remitly</span> I lead the Agentic AI &amp;
              Experimentation Platform: an MCP Gateway and policy layer, an agent registry with five GA
              agents, RAG strategy with cost controls, and the unified experimentation platform that runs
              800+ experiments a year and saves the company $1.5M annually.
            </p>
            <p className="font-serif text-[18px] leading-[1.6] text-[var(--paper-dim)] mb-6">
              I&apos;m most useful when the work is{" "}
              <em className="text-[var(--amber-soft)]">platform</em> — when the deliverable is something a
              hundred other engineers and PMs will build on top of, and the success metric is{" "}
              <em className="text-[var(--amber-soft)]">adoption × safety × cost</em>, not feature count. I
              think a lot about gateways, governance, evals, observability, and the unglamorous parts of
              making AI <em className="text-[var(--amber-soft)]">land</em> inside a real company.
            </p>
            <p className="font-serif text-[18px] leading-[1.6] text-[var(--paper-dim)]">
              Looking for the next problem now. Probably AI platform, agent infrastructure, or developer
              productivity. Senior or Senior+. Based in Seattle, open to remote-US or hybrid.
            </p>
          </div>

          <aside className="col-span-12 lg:col-span-3 lg:pl-6 lg:border-l lg:border-[var(--rule)] mt-10 lg:mt-0">
            <div className="label mb-4">manifest</div>
            <ul className="font-mono text-[13px] text-[var(--paper-dim)] space-y-3 leading-[1.55]">
              <li>
                <span className="text-[var(--amber)]">→</span> Platforms over features
              </li>
              <li>
                <span className="text-[var(--amber)]">→</span> Adoption is the metric
              </li>
              <li>
                <span className="text-[var(--amber)]">→</span> Evals before vibes
              </li>
              <li>
                <span className="text-[var(--amber)]">→</span> Cost is a product surface
              </li>
              <li>
                <span className="text-[var(--amber)]">→</span> Governance &gt; gatekeeping
              </li>
              <li>
                <span className="text-[var(--amber)]">→</span> Ship the boring 80%
              </li>
            </ul>

            <div className="label mt-10 mb-4">artifacts</div>
            <ul className="font-mono text-[13px] text-[var(--paper-dim)] space-y-2">
              <li>PRFAQs · PRDs · API contracts</li>
              <li>Eval harnesses · runbooks</li>
              <li>Onboarding guides · workshops</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
