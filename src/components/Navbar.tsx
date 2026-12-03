import { useState } from "react";
import { Link, NavLink } from "react-router";
import { cn } from "@/lib/utils";
import { FlowerLogo } from "./FlowerLogo";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function linkClass({ isActive }: { isActive: boolean }) {
  return cn(
    "inline-flex min-h-12 items-center justify-center rounded-[50%] border-2 border-ink bg-white px-8 font-display text-2xl shadow-[0_4px_0_0_#0B0B0B] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_8px_0_0_#0B0B0B] active:translate-y-0.5 active:shadow-[0_2px_0_0_#0B0B0B] md:min-h-12 md:px-6 md:text-2xl lg:min-h-14 lg:px-10 lg:text-3xl",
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