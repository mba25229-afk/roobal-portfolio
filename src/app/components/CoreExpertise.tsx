import { GitBranch, BarChart3, Layers, Network } from "lucide-react";

const CoreExpertise = () => {
  const expertise = [
    {
      title: "STRATEGY",
      description: "High-level architectural planning and market positioning.",
      Icon: GitBranch,
    },
    {
      title: "DATA ANALYTICS",
      description: "Precision insights derived from complex neural datasets.",
      Icon: BarChart3,
    },
    {
      title: "TECH STACK",
      description: "Robust foundations built on scalable computer science logic.",
      Icon: Layers,
    },
    {
      title: "SYNERGY",
      description: "Seamless communication across cross-functional digital layers.",
      Icon: Network,
    },
  ];

  return (
    <section id="core-expertise" className="section-shell">
      <div className="text-center mb-10 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">Core Expertise</p>
        <h2 className="text-3xl font-bold text-textPrimary" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
          Strategic Systems
        </h2>
        <div className="mx-auto h-[1px] w-24 bg-accent/60" aria-hidden></div>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {expertise.map((item) => (
          <div
            key={item.title}
            className="card p-6 text-center hover:-translate-y-2 hover:shadow-glow-hover hover:border-accent/40"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15">
              <item.Icon className="h-6 w-6 text-accent" />
            </div>
            <h3
              className="text-xl font-semibold text-textPrimary mb-2"
              style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
            >
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-textSecondary">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoreExpertise;
