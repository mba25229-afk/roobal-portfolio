import { education } from "../data/content";
import SectionHeader from "./SectionHeader";

const Education = () => {
  return (
    <section id="education" className="section-shell">
      <SectionHeader eyebrow="System Credentials" title="Education & Certifications" />
      <div className="relative space-y-6 border-l border-accent/30 pl-6">
        {education.map((item) => (
          <div key={item.title} className="card relative bg-surface/80 p-5">
            <span className="absolute -left-[14px] top-5 h-3 w-3 rounded-full bg-accent" aria-hidden></span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">{item.period}</p>
            <h3 className="text-lg font-semibold text-textPrimary" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
              {item.title}
            </h3>
            <p className="text-sm text-textSecondary">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
