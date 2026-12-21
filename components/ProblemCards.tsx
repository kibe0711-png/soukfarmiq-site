const capabilities = [
  {
    title: "Live ops data",
    line: "Your floor staff log it, your board sees it. Same day.",
    detail:
      "Operational data flows from the field, the floor, and the packhouse into one system. No waiting for someone to compile it. Dashboards update in real time.",
  },
  {
    title: "Automated reporting",
    line: "Weekly digests land in inboxes. The Sunday spreadsheet is gone.",
    detail:
      "Scheduled reports generate themselves — P&L per crop, labour cost per phase, export reconciliation. Friday at 5 pm, every week, no manual work.",
  },
  {
    title: "Cost visibility",
    line: "Cost per kg, per phase, per crew. Not end-of-month surprises.",
    detail:
      "Every shift, activity, and payment lands in the same system. You see margin the day after you ship, not when the accountant finishes month-end.",
  },
];

export default function Capabilities() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50/70">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-blue-700 tracking-widest uppercase mb-3">
            Capabilities
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight font-[family-name:var(--font-display)]">
            One system for your entire operation.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {capabilities.map((c) => (
            <article
              key={c.title}
              className="bg-white border border-gray-200/80 p-6 flex flex-col hover:border-gray-300 hover:shadow-sm transition-all"
            >
              <h3 className="text-sm font-semibold text-gray-900 leading-tight font-[family-name:var(--font-display)]">
                {c.title}
              </h3>
              <p className="mt-2 text-base font-medium text-blue-700 leading-snug">
                {c.line}
              </p>
              <p className="mt-3 text-sm text-gray-500 leading-relaxed">{c.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
