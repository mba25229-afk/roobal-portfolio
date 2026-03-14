import { Code, Zap, Target } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      label: "COMPLETED PROTOCOLS",
      value: "6+",
      subtext: "Strategic projects delivered",
      Icon: Code,
    },
    {
      label: "CS PROFICIENCY",
      value: "99.9%",
      subtext: "Computer Science foundation",
      Icon: Zap,
    },
    {
      label: "STRATEGIC IMPACT",
      value: "MAXIMUM",
      subtext: "Business value delivered",
      Icon: Target,
    },
  ];

  return (
    <section id="stats" className="section-shell">
      <div className="text-center mb-12 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">Performance Metrics</p>
        <h2 className="text-3xl font-bold text-textPrimary" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
          Operational Telemetry
        </h2>
        <div className="mx-auto h-[1px] w-24 bg-accent/60" aria-hidden></div>
      </div>

      <div className="grid gap-8 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="card relative overflow-hidden p-8 text-center hover:-translate-y-2 hover:shadow-glow-hover hover:border-accent/40"
          >
            <div className="absolute inset-0 opacity-10" aria-hidden>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.18),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(14,165,233,0.18),transparent_30%)]" />
            </div>
            <div className="relative mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/15">
              <stat.Icon className="h-8 w-8 text-accent" />
            </div>
            <p className="relative text-5xl font-bold text-textPrimary" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
              {stat.value}
            </p>
            <h3 className="relative mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {stat.label}
            </h3>
            <p className="relative mt-2 text-sm text-textSecondary">{stat.subtext}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
