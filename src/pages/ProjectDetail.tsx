import { useParams } from "react-router";
import { projects } from "@/data/projects";
import { Cutout } from "@/components/Cutout";
import { OvalLink } from "@/components/OvalLink";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="mx-auto max-w-[1200px] px-6 pt-24 text-center md:px-10">
        <h1 className="font-display text-6xl">Project not found</h1>
        <div className="mt-8">
          <OvalLink to="/projects">Back to projects</OvalLink>
        </div>
      </main>
    );
  }

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main className="mx-auto max-w-[1200px] px-6 pt-12 md:px-10 md:pt-16">
      <p className="text-sm tracking-wide text-neutral-600 uppercase">
        {project.category} · {project.year}
      </p>
      <h1 className="mt-2 font-display text-6xl leading-none md:text-9xl">{project.title}</h1>

      <Cutout rotate={-1} className="mt-12 h-[320px] overflow-hidden md:h-[480px]">
        <div className="h-full w-full" style={{ backgroundColor: project.color }} />
      </Cutout>

      <div className="mt-16 grid gap-10 md:grid-cols-12">
        <p className="text-xl leading-relaxed md:col-span-7">{project.summary}</p>
        <ul className="flex flex-wrap content-start gap-3 md:col-span-5">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border-2 border-ink bg-white px-5 py-2 text-sm font-medium">
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 flex flex-wrap gap-6">
        <OvalLink to="/projects">All projects</OvalLink>
        <OvalLink to={`/projects/${next.slug}`} variant="filled">
          Next project
        </OvalLink>
      </div>
    </main>
  );
}