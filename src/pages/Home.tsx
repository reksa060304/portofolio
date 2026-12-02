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
      <section className="mx-auto max-w-[1200px] px-6 pt-12 text-center md:px-10 md:pt-16">
        <h1 className="font-display text-6xl leading-[0.95] md:text-8xl lg:text-[9rem]">
          Hi, I'm {site.name}{" "}
          <br />a <span className="text-brand-blue italic">{site.role}</span>
          <br />
          building playful <span className="text-brand-blue italic">web</span> experiences.
        </h1>

        <div className="mt-12 flex flex-wrap justify-center gap-6">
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
        <div className="mb-12 flex items-end justify-between">
          <h2 className="font-display text-5xl md:text-7xl">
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

      <section className="mx-auto max-w-[1200px] px-6 pt-32 text-center md:px-10">
        <h2 className="font-display text-6xl md:text-9xl">
          Let's <span className="text-brand-blue italic">talk</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          <OvalLink to="/contact" variant="filled">
            Get in touch
          </OvalLink>
        </div>
      </section>
    </main>
  );
}