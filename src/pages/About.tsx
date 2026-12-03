import { site } from "@/data/site";
import { Cutout } from "@/components/Cutout";
import { OvalLink } from "@/components/OvalLink";
import { ovalClasses } from "@/components/OvalButton";

const facts = [
  ["Role", site.role],
  ["Location", site.location],
  ["Stack", "React, TypeScript, Tailwind, GSAP"],
  ["Status", "Open to work"],
] as const;

const skills = [
  { name: "React", color: "#F7B6D8" },
  { name: "TypeScript", color: "#7FA6E0" },
  { name: "Tailwind", color: "#CFE87A" },
  { name: "GSAP", color: "#DDD3F5" },
  { name: "Figma", color: "#F5E6A8" },
];

export default function About() {
  return (
    <main className="mx-auto grid max-w-[1200px] gap-12 px-6 pt-12 lg:grid-cols-12 md:px-10 md:pt-16">
      <div className="lg:col-span-5">
        <Cutout
          rotate={-3}
          className="flex h-[360px] sm:h-[420px] lg:h-[480px] items-end justify-center rounded-t-[999px] bg-brand-pink pb-6 text-sm"
        >
          [Foto kamu]
        </Cutout>
      </div>

      <div className="lg:col-span-7">
        <h1 className="font-display text-heading text-balance">
          I design and build things that feel <span className="text-brand-blue italic">human.</span>
        </h1>
        <p className="mt-8 text-lg leading-relaxed">
          [Ceritakan dirimu: latar belakang, apa yang kamu suka, dan cara kerjamu. Dua sampai tiga kalimat sudah cukup.]
        </p>

        <dl className="mt-10 border-t-2 border-ink">
          {facts.map(([label, value]) => (
            <div key={label} className="flex gap-6 border-b-2 border-ink py-4">
              <dt className="w-28 shrink-0 text-sm tracking-wide text-neutral-600 uppercase">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-8 flex flex-wrap gap-3">
          {skills.map((s) => (
            <li
              key={s.name}
              className="rounded-full border-2 border-ink px-5 py-2 text-sm font-medium"
              style={{ backgroundColor: s.color }}
            >
              {s.name}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-6">
          <OvalLink to="/contact" variant="filled">
            Get in touch
          </OvalLink>
          <a className={ovalClasses("outlined")} href={site.cvUrl} download>
            Download CV
          </a>
        </div>
      </div>
    </main>
  );
}