import { contact } from "../data/content";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const ContactFooter = () => {
  return (
    <footer id="contact" className="section-shell pt-10">
      <div className="rounded-2xl border border-accent/30 bg-surface/90 px-8 py-10 shadow-glow">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent/70">End Transmission</p>
        <h3 className="mt-2 text-3xl font-semibold text-textPrimary" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
          Ready to deploy on strategy, product, or analytics missions.
        </h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a className="card flex items-center gap-3 bg-surface/80 p-4" href={`mailto:${contact.email}`} aria-label="Email Roobal">
            <Mail className="h-5 w-5 text-accent" />
            <div>
              <p className="text-textSecondary text-sm">Email</p>
              <p className="font-semibold text-textPrimary">{contact.email}</p>
            </div>
          </a>
          <a className="card flex items-center gap-3 bg-surface/80 p-4" href={`tel:${contact.phone}`} aria-label="Call Roobal">
            <Phone className="h-5 w-5 text-accent" />
            <div>
              <p className="text-textSecondary text-sm">Phone</p>
              <p className="font-semibold text-textPrimary">{contact.phone}</p>
            </div>
          </a>
          <a className="card flex items-center gap-3 bg-surface/80 p-4" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <Linkedin className="h-5 w-5 text-accent" />
            <div>
              <p className="text-textSecondary text-sm">LinkedIn</p>
              <p className="font-semibold text-textPrimary">linkedin.com/in/roobalwaghmare</p>
            </div>
          </a>
          <a className="card flex items-center gap-3 bg-surface/80 p-4" href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Github className="h-5 w-5 text-accent" />
            <div>
              <p className="text-textSecondary text-sm">GitHub</p>
              <p className="font-semibold text-textPrimary">roobalwaghmare</p>
            </div>
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-textSecondary">
          <span>{contact.location}</span>
          <span className="h-1 w-1 rounded-full bg-textSecondary" aria-hidden></span>
          <span>© 2026 Digital Operations. All systems optimized.</span>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
