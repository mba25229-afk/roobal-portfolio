"use client";

import { about } from "../data/content";
import SectionHeader from "./SectionHeader";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="section-shell">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
        <SectionHeader eyebrow="System Overview" title="Positioning" subtitle="Strategic mindset anchored by data and execution." />
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            {about.paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1, ease: "easeOut" }}
                className="text-textSecondary leading-relaxed"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">Key Metrics</p>
            <div className="space-y-3">
              {about.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="card flex items-center justify-between border-accent/25 bg-accent/5 p-4 hover:border-accent/40"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent/70">{stat.label}</p>
                    <p className="text-xl font-semibold text-textPrimary" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
                      {stat.value}
                    </p>
                  </div>
                  <span className="h-4 w-1 rounded-full bg-accent" aria-hidden></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
