import { interests } from "../data/content";
import SectionHeader from "./SectionHeader";

const Interests = () => {
  return (
    <section id="interests" className="section-shell">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Human Layer" title="Interests" subtitle="Signals beyond the resume." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((interest) => (
            <div
              key={interest.title}
              className="card p-5 text-center hover:-translate-y-2 hover:shadow-glow-hover hover:border-accent/40"
            >
              <div className="text-3xl" aria-hidden>{interest.icon}</div>
              <p
                className="mt-3 text-base font-semibold text-textPrimary"
                style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
              >
                {interest.title}
              </p>
              <p className="mt-2 text-sm text-textSecondary">{interest.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;
