"use client";

import { skills } from "../data/content";
import SectionHeader from "./SectionHeader";
import { motion } from "framer-motion";

const Skills = () => {
  return (
    <section id="digital-arsenal" className="section-shell">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
        <SectionHeader eyebrow="Digital Arsenal" title="Toolkit" subtitle="Frameworks, technologies, and methodologies for strategic operations" />
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <motion.div
              key={group}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 + Math.random() * 0.2, ease: "easeOut" }}
              className="card border-accent/25 bg-surface/80 p-6 hover:-translate-y-1 hover:shadow-glow-hover"
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent/70">{group}</p>
              <div className="flex flex-wrap gap-3">
                {items.map((item) => (
                  <span
                    key={item}
                    className="badge border border-accent/30 bg-transparent text-textPrimary hover:bg-accent/15 hover:text-textPrimary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
