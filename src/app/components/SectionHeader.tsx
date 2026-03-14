import React from "react";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

const SectionHeader: React.FC<Props> = ({ eyebrow, title, subtitle }) => {
  return (
    <div className="mb-12 space-y-4 text-center">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/70">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className="text-3xl font-bold text-textPrimary"
        style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mx-auto max-w-xl text-lg text-textSecondary">
          {subtitle}
        </p>
      ) : null}
      <div className="mx-auto mt-4 h-0.5 w-24 bg-accent/70"></div>
    </div>
  );
};

export default SectionHeader;
