import { useEffect, useRef } from "react";
import type { Project } from "../data/content";

interface Props {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: Props) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    const firstFocusable = dialogRef.current?.querySelector<HTMLElement>("button, a");
    firstFocusable?.focus();
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-base/90 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-accent/30 bg-surface/95 p-6 shadow-2xl shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-accent/70">Case Briefing</p>
            <h3
              className="text-2xl font-bold text-textPrimary"
              style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
            >
              {project.title}
            </h3>
            <p className="text-sm text-accent/70">{project.metrics}</p>
          </div>
          <button
            onClick={onClose}
            className="btn-secondary hover:bg-accent/15 hover:text-textPrimary"
            aria-label="Close case study"
          >
            TERMINATE
          </button>
        </div>

        <div className="space-y-5 text-textSecondary">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">Operational Problem</p>
            <p>{project.problem}</p>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">Tactical Approach</p>
            <p>{project.approach}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">Analysis Protocols</p>
              <ul className="space-y-2 text-sm leading-relaxed">
                {project.analysis.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">Operational Impact</p>
              <ul className="space-y-2 text-sm leading-relaxed">
                {project.impact.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">Technical Stack</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="badge border border-accent/30 bg-transparent text-textPrimary hover:bg-accent/15 hover:text-textPrimary"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
