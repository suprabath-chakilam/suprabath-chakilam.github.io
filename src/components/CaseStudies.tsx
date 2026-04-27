type CS = {
  num: string;
  org: string;
  title: string;
  problem: string;
  approach: string[];
  outcome: { metric: string; label: string }[];
  artifacts: string[];
  status: string;
  year: string;
};

const cases: CS[] = [
  {
    num: "01",
    org: "Remitly",
    year: "2025—now",
    status: "live · ga",
    title: "MCP Gateway + Agent Registry — making AI a first-class internal platform.",
    problem:
      "Engineering teams across Remitly were spinning up their own LLM integrations — each with bespoke auth, no shared evals, no cost ceiling, no audit trail. Compliance was nervous, finance was nervous, and product velocity stalled because every agent was a side-project.",
    approach: [
      "Defined the MCP (Model Context Protocol) Gateway as the single chokepoint between the company and any model — auth, policy, observability, cost.",
      "Designed an agent registry: a typed catalog of every internal agent with owners, evals, change logs, and rollout state — like a service registry, but for AI.",
      "Wrote the policy layer: which teams can call which tools, which datasets, with which redaction rules, on which models, at what cost cap.",
      "Built the AI Champions program — paired one engineer/PM per pillar with the platform team so adoption was pulled, not pushed.",
      "Standardized eval harnesses + a shared skills library so new agents could ship without each team reinventing observability.",
    ],
    outcome: [
      { metric: "5", label: "agents to GA · 2025" },
      { metric: "1", label: "policy layer · org-wide" },
      { metric: "Pulled", label: "adoption model" },
    ],
    artifacts: ["PRFAQ · Gateway", "PRD · Registry", "Workshop deck · Champions"],
  },
  {
    num: "02",
    org: "Remitly",
    year: "2025",
    status: "ga",
    title: "Five A/B tools → one experimentation platform that pays for itself.",
    problem:
      "Five different experimentation tools, four different stats engines, three different sources of truth. Teams ran ~800 experiments a year and still argued about results. Power analysis was a 6-hour manual ritual nobody enjoyed.",
    approach: [
      "Wrote a PRFAQ for the unified experimentation + feature-management platform — one stats engine, one decision protocol, one place to launch a flag.",
      "Migrated 800+ experiments/year onto the new platform with a phased shadow-launch approach so no team felt forced.",
      "Automated power analysis end-to-end: paste the metric, get the sample size and runway in seconds.",
      "Built onboarding guides + ran hands-on workshops so PMs and analysts could self-serve from day one.",
    ],
    outcome: [
      { metric: "$1.5M", label: "annual cost savings" },
      { metric: "−40%", label: "time-to-insight" },
      { metric: "−6 hrs", label: "manual analysis / experiment" },
    ],
    artifacts: ["PRFAQ · Unified platform", "Migration plan · 5→1", "Onboarding guide"],
  },
  {
    num: "03",
    org: "Symbl.ai",
    year: "2022—2024",
    status: "shipped",
    title: "Real-Time Agent Assist + observability — turning support tickets into platform credit.",
    problem:
      "Symbl had powerful real-time conversational AI but enterprise customers struggled with three things: latency tuning, debugging when results were off, and making the API legible to their own analysts.",
    approach: [
      "Launched Real-Time Agent Assist + the Call Score API so contact-center teams got actionable scoring, not just transcripts.",
      "Built the API Logs surface — every request, response, and decision visible to the customer's developers in one place.",
      "Designed the Insights UI for customers' internal analytics teams to query conversation data without leaving the tool.",
      "Shipped the Web SDK so customers could instrument browser-based streams without server-side glue.",
      "Stood in as voice-of-customer in pre-sales calls — every enterprise objection became an item on the roadmap or a doc fix.",
    ],
    outcome: [
      { metric: "+30%", label: "API usage" },
      { metric: "−70%", label: "support tickets" },
      { metric: "+15%", label: "internal LLM adoption" },
      { metric: "+18%", label: "platform usage" },
    ],
    artifacts: ["PRD · Agent Assist", "API contract · Call Score", "Customer playbooks"],
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative z-10 border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 mb-14">
          <div className="col-span-12 lg:col-span-3">
            <div className="label mb-3">§03</div>
            <div className="font-serif italic text-[var(--paper-dim)] text-[18px] leading-snug max-w-[24ch]">
              Case studies — three pieces of plumbing.
            </div>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="headline text-[36px] md:text-[48px] lg:text-[56px] mb-4">
              Three problems. <em>Three platforms.</em> One operating principle.
            </h2>
            <p className="font-serif text-[var(--paper-dim)] text-[17px] leading-[1.6] max-w-[58ch]">
              Pick the chokepoint, give it a contract, and make adoption easier than DIY. Below: long-form,
              honest write-ups — the problem as it actually was, the moves I actually made, and what
              actually shipped.
            </p>
          </div>
        </div>

        <div className="space-y-0">
          {cases.map((c, idx) => (
            <article
              key={c.num}
              className="grid grid-cols-12 gap-x-6 lg:gap-x-10 py-14 border-t border-[var(--rule)]"
            >
              <aside className="col-span-12 lg:col-span-3 mb-6 lg:mb-0">
                <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--amber)] mb-3">
                  case study · {c.num}
                </div>
                <div className="font-serif text-[20px] text-[var(--paper)] mb-1">{c.org}</div>
                <div className="font-mono text-[12px] text-[var(--paper-dim)] mb-5">{c.year} · {c.status}</div>
                <div className="label mb-2">artifacts</div>
                <ul className="font-mono text-[12.5px] text-[var(--paper-dim)] space-y-1">
                  {c.artifacts.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
              </aside>

              <div className="col-span-12 lg:col-span-6">
                <h3 className="font-serif text-[26px] md:text-[30px] lg:text-[34px] leading-[1.15] text-[var(--paper)] mb-7">
                  {c.title}
                </h3>

                <div className="label mb-2">the problem</div>
                <p className="font-serif text-[17px] leading-[1.6] text-[var(--paper-dim)] mb-7">{c.problem}</p>

                <div className="label mb-2">the move</div>
                <ul className="space-y-2.5 font-serif text-[16px] text-[var(--paper-dim)] leading-[1.55] pl-4 mb-7">
                  {c.approach.map((s, i) => (
                    <li key={i} className="marker-amber relative">{s}</li>
                  ))}
                </ul>
              </div>

              <aside className="col-span-12 lg:col-span-3 lg:pl-6 lg:border-l lg:border-[var(--rule)]">
                <div className="label mb-4">outcome</div>
                <ul className="space-y-5">
                  {c.outcome.map((o) => (
                    <li key={o.label}>
                      <div className="metric font-serif text-[36px] lg:text-[42px] text-[var(--paper)] leading-none mb-1">
                        {o.metric}
                      </div>
                      <div className="font-mono text-[11.5px] text-[var(--paper-dim)] uppercase tracking-[0.12em]">
                        {o.label}
                      </div>
                    </li>
                  ))}
                </ul>

                {idx === 0 && (
                  <div className="mt-9 pt-6 border-t border-[var(--rule-soft)]">
                    <div className="label mb-2">why it matters</div>
                    <p className="font-serif italic text-[15px] leading-[1.55] text-[var(--paper-dim)]">
                      A gateway plus a registry is the difference between &ldquo;we use AI&rdquo; and{" "}
                      &ldquo;we run an AI <em>platform</em>.&rdquo;
                    </p>
                  </div>
                )}
              </aside>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
