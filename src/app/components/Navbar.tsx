import Link from "next/link";

const navLinks = [
  { href: "#core-expertise", label: "STRATEGY" },
  { href: "#stats", label: "DATA" },
  { href: "#projects", label: "TECH" },
  { href: "#digital-arsenal", label: "COMMUNICATION" },
  { href: "#contact", label: "CONTACT" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-40 border-b border-accent/20 bg-base/70 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between py-4">
        <Link href="#" className="text-sm font-semibold tracking-[0.3em] text-accent" aria-label="Roobal Waghmare home">
          ROOBAL WAGHMARE
        </Link>
        <div className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.18em] text-textSecondary lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-accent">
              {link.label}
            </Link>
          ))}
        </div>
        <a href="mailto:roobalwaghmare47@gmail.com" className="btn-primary text-xs px-5 py-2">
          LET&apos;S CONNECT
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
