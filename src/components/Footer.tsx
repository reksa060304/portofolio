import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mx-auto mt-32 max-w-[1200px] px-6 pb-10 md:px-10">
      <div className="flex flex-col gap-4 border-t-2 border-ink pt-8 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex gap-6">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand-blue">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-brand-blue">
          {site.email}
        </a>
      </div>
    </footer>
  );
}