type Role = {
  company: string;
  role: string;
  loc: string;
  start: string;
  end: string;
  status: "live" | "shipped" | "ga" | "archived";
  bullets: string[];
  archetype: string;
};

const roles: Role[] = [
  {
    company: "Remitly",
    role: "Product Manager · GenAI & Experimentation",
    loc: "Seattle, WA",
    start: "Feb 2025",
    end: "Present",
    status: "live",
    archetype: "AI PLATFORM",
    bullets: [
      "MCP (Model Context Protocol) Gateway + policy layer — standardized model context delivery with access controls, compliance, observability, and responsible-AI governance.",
      "Built an agentic framework + internal registry; shipped 5 production-grade agents to GA including AI Code Review and NLQ.",
      "Defined RAG product + technical strategy; centralized knowledge-base PoC, vector storage, cost controls.",
      "Drove GenAI adoption at scale via the AI Champions program, gateway onboarding, shared skills libraries, and standardized evaluation practices.",
      "Consolidated 5 experimentation tools into a unified platform — 800+ experiments/year, $1.5M annual savings.",
      "Automated power analysis — eliminated 6+ hours of manual analysis per experiment, −40% time-to-insight.",
    ],
  },
  {
    company: "Symbl.ai",
    role: "Senior Product Manager · AI/ML",
    loc: "Austin, TX",
    start: "Feb 2022",
    end: "Jan 2025",
    status: "shipped",
    archetype: "APPLIED AI APIs",
    bullets: [
      "Led the Applied AI platform & API products for real-time conversational intelligence, used by enterprise customers.",
      "Launched Real-Time Agent Assist + Call Score API — drove +30% API usage.",
      "Built NLQ (Natural Language Querying) for analytics teams using semantic parsing and RAG.",
      "Designed and shipped Insights UI — +15% internal LLM adoption.",
      "Owned observability (API Logs) — −70% support tickets, +18% platform usage.",
      "Launched Web SDK for browser-based streaming — ~6% of streaming API traffic.",
    ],
  },
  {
    company: "Medifast",
    role: "Product Manager",
    loc: "Lehi, UT",
    start: "Sep 2021",
    end: "Feb 2022",
    status: "shipped",
    archetype: "GROWTH / E-COMM",
    bullets: [
      "Launched Optavia in Hong Kong + Singapore — +10% global engagement.",
      "Mentored a 9-person product/BA team; introduced A/B testing and the OKR framework.",
      "Optimized PDP/PLP designs — +18% conversion via A/B testing and personalized recommendations.",
      "Reduced cart abandonment 27%; automated order processing — saved 500 hrs/yr, +15% retention.",
    ],
  },
  {
    company: "Gov2Biz",
    role: "Technical Product Manager",
    loc: "San Antonio, TX",
    start: "Oct 2020",
    end: "Sep 2021",
    status: "shipped",
    archetype: "B2G PLATFORM",
    bullets: [
      "Launched the Excise Tax Platform — 54K customers and $11M+ in transactions within two months.",
      "Owned product discovery, roadmap, and delivery across engineering, design, and client stakeholders.",
      "Built consensus with C-Suite and senior leadership using customer research, analytics, and use cases.",
    ],
  },
  {
    company: "Texas A&M University",
    role: "Product Lead",
    loc: "Houston, TX",
    start: "Sep 2019",
    end: "Aug 2020",
    status: "archived",
    archetype: "RESEARCH",
    bullets: [
      "Built ML models predicting subsea pipeline corrosion — +30% prediction accuracy over baseline.",
    ],
  },
  {
    company: "The Doris Group",
    role: "Project Manager",
    loc: "Houston, TX",
    start: "Sep 2018",
    end: "Aug 2019",
    status: "archived",
    archetype: "ENGINEERING",
    bullets: [
      "Led offshore + renewable-energy projects, $0.5M–$5M budgets; technical lead for a $1M solar power deployment.",
    ],
  },
];

const statusTag = (s: Role["status"]) => {
  switch (s) {
    case "live":
      return <span className="tag tag-active"><span className="dot bg-[var(--amber)] blink" /> live · current</span>;
    case "ga":
      return <span className="tag tag-ga"><span className="dot bg-[var(--sage)]" /> ga</span>;
    case "shipped":
      return <span className="tag"><span className="dot bg-[var(--paper-faint)]" /> shipped</span>;
    case "archived":
      return <span className="tag"><span className="dot bg-[var(--rule)]" /> archived</span>;
  }
};

export function WorkLog() {
  return (
    <section id="work" className="relative z-10 border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 mb-14">
          <div className="col-span-12 lg:col-span-3">
            <div className="label mb-3">§02</div>
            <div className="font-serif italic text-[var(--paper-dim)] text-[18px] leading-snug max-w-[24ch]">
              Work log — chronological, reverse.
            </div>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="headline text-[36px] md:text-[48px] lg:text-[56px] mb-4">
              Six companies. <em>One thread:</em> ship the platform, then teach the org to use it.
            </h2>
            <p className="font-serif text-[var(--paper-dim)] text-[17px] leading-[1.6] max-w-[58ch]">
              Numbers below are mine. Where a metric appears, it&apos;s something I personally drove or
              co-led — not a department aggregate. Where it&apos;s vague, it&apos;s honest.
            </p>
          </div>
        </div>

        <div className="space-y-0">
          {roles.map((r, i) => (
            <article
              key={r.company + r.start}
              className="group grid grid-cols-12 gap-x-6 lg:gap-x-10 py-8 border-t border-[var(--rule)] hover:bg-[var(--bg-elev)] transition-colors"
            >
              <div className="col-span-12 lg:col-span-2 flex flex-col gap-2 mb-4 lg:mb-0">
                <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--paper-faint)]">
                  {String(roles.length - i).padStart(2, "0")} / {String(roles.length).padStart(2, "0")}
                </div>
                <div className="font-mono text-[12.5px] text-[var(--paper-dim)] leading-tight">
                  {r.start}<br />→ {r.end}
                </div>
                <div className="mt-1">{statusTag(r.status)}</div>
              </div>

              <div className="col-span-12 lg:col-span-7">
                <div className="flex items-baseline gap-3 flex-wrap mb-1">
                  <h3 className="font-serif text-[26px] lg:text-[30px] text-[var(--paper)] leading-tight">
                    {r.company}
                  </h3>
                  <span className="label">{r.archetype}</span>
                </div>
                <div className="font-serif italic text-[17px] text-[var(--amber-soft)] mb-4">
                  {r.role} · {r.loc}
                </div>
                <ul className="space-y-2.5 font-serif text-[16px] text-[var(--paper-dim)] leading-[1.55] pl-4">
                  {r.bullets.map((b, j) => (
                    <li key={j} className="marker-amber relative">{b}</li>
                  ))}
                </ul>
              </div>

              <div className="col-span-12 lg:col-span-3 lg:pl-6 lg:border-l lg:border-[var(--rule)] mt-6 lg:mt-0">
                <div className="label mb-3">delta</div>
                <div className="space-y-2 font-mono text-[13px] text-[var(--paper-dim)]">
                  {i === 0 && (
                    <>
                      <div className="flex justify-between"><span>agents.ga</span><span className="text-[var(--paper)]">5</span></div>
                      <div className="flex justify-between"><span>annual.savings</span><span className="text-[var(--paper)]">$1.5M</span></div>
                      <div className="flex justify-between"><span>experiments/yr</span><span className="text-[var(--paper)]">800+</span></div>
                      <div className="flex justify-between"><span>tts.insight</span><span className="text-[var(--paper)]">−40%</span></div>
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <div className="flex justify-between"><span>api.usage</span><span className="text-[var(--paper)]">+30%</span></div>
                      <div className="flex justify-between"><span>tickets</span><span className="text-[var(--paper)]">−70%</span></div>
                      <div className="flex justify-between"><span>llm.adoption</span><span className="text-[var(--paper)]">+15%</span></div>
                      <div className="flex justify-between"><span>web.sdk.share</span><span className="text-[var(--paper)]">~6%</span></div>
                    </>
                  )}
                  {i === 2 && (
                    <>
                      <div className="flex justify-between"><span>conversion</span><span className="text-[var(--paper)]">+18%</span></div>
                      <div className="flex justify-between"><span>cart.abandon</span><span className="text-[var(--paper)]">−27%</span></div>
                      <div className="flex justify-between"><span>retention</span><span className="text-[var(--paper)]">+15%</span></div>
                    </>
                  )}
                  {i === 3 && (
                    <>
                      <div className="flex justify-between"><span>customers</span><span className="text-[var(--paper)]">54K</span></div>
                      <div className="flex justify-between"><span>tx.processed</span><span className="text-[var(--paper)]">$11M+</span></div>
                      <div className="flex justify-between"><span>tts.live</span><span className="text-[var(--paper)]">2 mo</span></div>
                    </>
                  )}
                  {i === 4 && (
                    <div className="flex justify-between"><span>model.acc</span><span className="text-[var(--paper)]">+30%</span></div>
                  )}
                  {i === 5 && (
                    <div className="flex justify-between"><span>budget.led</span><span className="text-[var(--paper)]">$0.5M–$5M</span></div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
