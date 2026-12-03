import { Link } from "react-router";
import { site } from "@/data/site";
import { FlowerLogo } from "./FlowerLogo";

const linkClass =
  "underline-offset-4 hover:text-brand-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue";

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-lime">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-12 md:flex-row md:justify-between md:px-10">
        <div className="flex flex-col justify-between gap-10">
          <Link to="/" aria-label="Beranda">
            <FlowerLogo fill="none" />
          </Link>
          <p className="font-display text-2xl md:text-3xl">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-10 gap-y-8 font-display text-2xl sm:grid-cols-3 md:gap-x-16 md:text-3xl"
        >
          <ul className="space-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="space-y-2">
            <li>
              <Link to="/projects" className={linkClass}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="/about" className={linkClass}>
                About
              </Link>
            </li>
          </ul>

          <ul className="space-y-2">
            <li>
              <Link to="/contact" className={linkClass}>
                Let's talk
              </Link>
            </li>
            <li className="font-sans text-base break-all">
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}