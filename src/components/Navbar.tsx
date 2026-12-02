import { useState } from "react";
import { Link, NavLink } from "react-router";
import { cn } from "@/lib/utils";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function FlowerLogo() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="#fff" stroke="#0B0B0B" strokeWidth="2.5" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="32" cy="15" rx="9" ry="13" transform={`rotate(${angle} 32 32)`} />
      ))}
    </svg>
  );
}

function linkClass({ isActive }: { isActive: boolean }) {
  return cn(
    "inline-flex min-h-12 items-center justify-center rounded-[50%] border-2 border-ink bg-white px-8 font-display text-2xl transition-colors md:min-h-14 md:px-10 md:text-3xl",
    isActive && "border-brand-blue bg-brand-pink text-brand-blue",
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 mx-auto flex max-w-[1200px] items-center justify-between px-6 pt-6 md:px-10">
      <Link to="/" aria-label="Beranda">
        <FlowerLogo />
      </Link>

      <nav aria-label="Menu utama" className="hidden gap-7 md:flex">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={linkClass}>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        className="inline-flex min-h-12 items-center rounded-[50%] border-2 border-ink bg-white px-8 font-display text-2xl md:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu mobile"
          className="absolute top-full right-6 mt-3 flex flex-col gap-3 rounded-3xl border-2 border-ink bg-white p-4 md:hidden"
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}