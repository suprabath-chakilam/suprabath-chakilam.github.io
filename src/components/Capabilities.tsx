type Capability = {
  domain: string;
  items: { name: string; level: 1 | 2 | 3 | 4; note?: string }[];
};

const groups: Capability[] = [
  {
    domain: "AI Platform · Agentic",
    items: [
      { name: "MCP / model gateway design", level: 4, note: "Remitly · in production" },
      { name: "Agent registry & lifecycle", level: 4, note: "5 agents to GA" },
      { name: "RAG product strategy", level: 4, note: "vector store + cost controls" },
      { name: "Eval harness design", level: 3 },
      { name: "Responsible-AI / governance", level: 3, note: "policy layer · access controls" },
      { name: "LLM observability & cost", level: 3 },
    ],
  },
  {
    domain: "Product Craft",
    items: [
      { name: "PRFAQ / PRD writing", level: 4 },
      { name: "API contracts", level: 4, note: "Symbl public APIs" },
      { name: "Roadmap planning", level: 4 },
      { name: "Stakeholder mgmt · C-suite", level: 4 },
      { name: "Cross-functional adoption", level: 4, note: "AI Champions · workshops" },
      { name: "Pre-sales / VOC", level: 3 },
    ],
  },
  {
    domain: "Experimentation · Data",
    items: [
      { name: "Experimentation platform", level: 4, note: "5 → 1 · $1.5M saved" },
      { name: "Power analysis automation", level: 4 },
      { name: "Feature flag mgmt", level: 3 },
      { name: "OKR / metrics design", level: 3 },
      { name: "BigQuery · Looker · Tableau", level: 3 },
    ],
  },
  {
    domain: "Technical Fluency",
    items: [
      { name: "Python", level: 3 },
      { name: "SQL", level: 3 },
      { name: "JavaScript", level: 2 },
      { name: "AWS · GCP", level: 3, note: "AWS Cloud Practitioner" },
      { name: "ASR / NLP / conversational AI", level: 3, note: "Symbl · 3 yrs" },
    ],
  },
];

const Bar = ({ level }: { level: 1 | 2 | 3 | 4 }) => (
  <span className="inline-flex gap-[3px] items-center">
    {[1, 2, 3, 4].map((n) => (
      <span
        key={n}
        className="h-[7px] w-[14px] border border-[var(--rule)]"
        style={{ background: n <= level ? "var(--amber)" : "transparent" }}
      />
    ))}
  </span>
);

export function Capabilities() {
  return (
    <section id="capabilities" className="relative z-10 border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 mb-14">
          <div className="col-span-12 lg:col-span-3">
            <div className="label mb-3">§04</div>
            <div className="font-serif italic text-[var(--paper-dim)] text-[18px] leading-snug max-w-[24ch]">
              Capability inventory — honest scale.
            </div>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="headline text-[36px] md:text-[48px] lg:text-[56px] mb-4">
              <em>What I&apos;m good at,</em> and what I&apos;m still learning.
            </h2>
            <div className="flex items-center gap-6 font-mono text-[12px] text-[var(--paper-dim)]">
              <span className="flex items-center gap-2"><Bar level={4} /> shipped repeatedly</span>
              <span className="flex items-center gap-2"><Bar level={3} /> shipped &amp; comfortable</span>
              <span className="flex items-center gap-2"><Bar level={2} /> working knowledge</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {groups.map((g) => (
            <div key={g.domain}>
              <div className="flex items-baseline justify-between mb-5 pb-3 border-b border-[var(--rule)]">
                <div className="label label-amber">{g.domain}</div>
                <div className="font-mono text-[11.5px] text-[var(--paper-faint)]">
                  {g.items.length} entries
                </div>
              </div>
              <ul className="space-y-3.5">
                {g.items.map((it) => (
                  <li key={it.name} className="grid grid-cols-12 gap-3 items-baseline">
                    <div className="col-span-7 font-serif text-[17px] text-[var(--paper)]">
                      {it.name}
                      {it.note && (
                        <span className="block font-mono text-[11.5px] text-[var(--paper-faint)] mt-0.5">
                          {it.note}
                        </span>
                      )}
                    </div>
                    <div className="col-span-3 flex items-center"><Bar level={it.level} /></div>
                    <div className="col-span-2 text-right font-mono text-[12px] text-[var(--paper-dim)]">
                      {it.level}/4
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--rule)] grid grid-cols-12 gap-x-6 lg:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <div className="label mb-2">credentials</div>
            <p className="font-serif text-[16px] text-[var(--paper-dim)] leading-snug">
              AWS Certified Cloud Practitioner.
            </p>
          </div>
          <div className="col-span-12 md:col-span-5">
            <div className="label mb-2">education</div>
            <p className="font-serif text-[16px] text-[var(--paper-dim)] leading-snug">
              M.Eng. Interdisciplinary Engineering — Texas A&amp;M.
              <br />
              B.Tech. Mechanical Engineering — JNTU, Hyderabad.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4">
            <div className="label mb-2">visa · location</div>
            <p className="font-serif text-[16px] text-[var(--paper-dim)] leading-snug">
              On H-1B (PERM in progress). Based in Seattle, WA. Open to hybrid or remote-US.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
