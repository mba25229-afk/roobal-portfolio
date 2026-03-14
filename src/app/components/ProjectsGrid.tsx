"use client";

import { useState } from "react";
import { projects, type Project } from "../data/content";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const ProjectsGrid = () => {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-shell">
      <SectionHeader eyebrow="Mission Protocols" title="Completed Protocols" subtitle="Case studies with full briefings on request." />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} order={idx + 1} onOpen={setActive} />
        ))}
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
};

export default ProjectsGrid;
