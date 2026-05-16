import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-gradient-to-b from-black/95 via-zinc-950/92 to-black/75 backdrop-blur-xl">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center px-6">
        <Link to="/" className="inline-flex shrink-0 items-center">
          <img
            src={logo}
            alt="Forge Athletics"
            width={220}
            height={60}
            className="h-[38px] md:h-[48px] w-auto object-contain drop-shadow-[0_0_16px_rgba(255,59,48,0.25)]"
            loading="eager"
            decoding="async"
          />
        </Link>
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-10 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden border border-primary/30 bg-primary/95 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-[0_0_20px_oklch(0.62_0.22_25_/0.25)] transition-all hover:border-primary hover:shadow-[0_0_28px_oklch(0.62_0.22_25_/0.45)] md:inline-flex"
          >
            Join
          </Link>
          <button
            className="text-foreground md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden flex flex-col gap-4 border-t border-white/10 bg-black/95 px-6 py-4 backdrop-blur-xl">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-fit items-center justify-center border border-primary/40 bg-primary px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-[0_0_20px_oklch(0.62_0.22_25_/0.25)]"
          >
            Join
          </Link>
        </nav>
      )}
    </header>
  );
}