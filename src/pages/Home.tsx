import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";
import { OvalLink } from "@/components/OvalLink";
import { ovalClasses } from "@/components/OvalButton";
import { Sticker } from "@/components/Sticker";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <main>
      <section className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-[1200px] flex-col items-center justify-center px-6 pb-10 text-center md:px-10">
        <Sticker rotate={-6} className="mb-6 px-6 py-2 text-2xl md:text-4xl">
          Ring, ring!
        </Sticker>

        <h1 className="font-display text-balance">
          <span className="block text-hero">Hi, I'm {site.nickname}</span>
          <span className="mt-2 block text-heading">
            a <span className="text-brand-blue italic">{site.role}</span>
          </span>
        </h1>

        <p className="mt-6 font-display text-lead">
          building playful <span className="text-brand-blue italic">web</span>{" "}
          experiences.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4 md:gap-6">
          <OvalLink to="/projects" variant="filled">
            See projects
          </OvalLink>
          <a className={ovalClasses("outlined")} href={site.cvUrl} download>
            Download CV
          </a>
        </div>
      </section>

      <div className="mt-24">
        <Marquee />
      </div>
      <section className="mx-auto max-w-[1200px] px-6 pt-24 md:px-10">
        <div className="mb-12 flex items-end justify-between gap-4">
          <h2 className="font-display text-section">
            Selected <span className="text-brand-blue italic">work</span>
          </h2>
          <OvalLink to="/projects" className="hidden md:inline-flex">
            All projects
          </OvalLink>
        </div>
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pt-20 text-center md:px-10 md:pt-24">
        <h2 className="font-display text-cta">
          Let's <span className="text-brand-blue italic">talk</span>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center">
          <OvalLink to="/contact" variant="filled">
            Get in touch
          </OvalLink>
        </div>
      </section>
    </main>
  );
}
