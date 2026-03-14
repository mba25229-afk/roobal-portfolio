import type { Project } from "../data/content";

interface Props {
  project: Project;
  order: number;
  onOpen: (project: Project) => void;
}

const ProjectCard = ({ project, order, onOpen }: Props) => {
  const protocolId = `PROTOCOL-${String(order).padStart(2, "0")}`;

  return (
    <article className="card flex h-full flex-col gap-4 p-6 hover:-translate-y-2 hover:shadow-glow-hover hover:border-accent/40">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent/80">{protocolId}</p>
          <h3
            className="text-xl font-semibold text-textPrimary"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            {project.title}
          </h3>
        </div>
        <span className="badge bg-accent/15 text-[11px] uppercase tracking-[0.12em] text-accent">Access</span>
      </div>
      <p className="text-sm text-textSecondary leading-relaxed">{project.summary}</p>
      <p className="text-sm font-medium text-accent">{project.metrics}</p>
      <div className="flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <span key={tool} className="badge border border-accent/30 bg-transparent text-textPrimary">
            {tool}
          </span>
        ))}
      </div>
      <button
        onClick={() => onOpen(project)}
        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-accentAlt"
        aria-label={`Access briefing for ${project.title}`}
      >
        ACCESS BRIEFING
        <span aria-hidden>→</span>
      </button>
    </article>
  );
};

export default ProjectCard;
