import Image from "next/image";
import { hero } from "../data/content";

const Hero = () => {
  return (
    <section className="section-shell relative min-h-[620px] overflow-hidden">
      <div className="absolute left-6 top-4 z-10">
        <div className="status-indicator">SYSTEM ONLINE</div>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-7">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent">Strategic Thinker</p>
          <h1
            className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Strategic Thinker
            <span className="text-accent italic"> with CS Background</span>
          </h1>
          <p className="max-w-2xl text-lg text-textSecondary">
            Merging technical precision with strategic foresight in a digital space inspired by retro-futurism and high-performance architecture.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a className="btn-primary" href={hero.primaryCta.href} target="_blank" rel="noreferrer" download>
              {hero.primaryCta.label}
            </a>
            <a className="btn-secondary" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-textSecondary">
            <span className="h-0.5 w-12 bg-accent/50" aria-hidden></span>
            <span>STRATEGY | DATA | TECH | COMMUNICATION</span>
            <span className="h-0.5 w-12 bg-accent/50" aria-hidden></span>
          </div>
        </div>

        <div className="relative mx-auto flex h-[320px] w-[300px] items-center justify-center rounded-2xl shadow-photo-glow lg:h-[360px] lg:w-[340px]">
          <div className="photo-frame h-full w-full">
            <Image
              src="/headshot.svg"
              alt="Roobal Waghmare headshot"
              fill
              priority
              sizes="(max-width: 768px) 260px, 300px"
              className="object-cover"
              style={{ filter: "grayscale(50%)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

