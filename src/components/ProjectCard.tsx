import { Link } from "react-router";
import type { Project } from "@/data/projects";
import { Cutout } from "./Cutout";

type Props = { project: Project; index: number };

export function ProjectCard({ project, index }: Props) {
  return (
    <Link to={`/projects/${project.slug}`} className="group block">
      <Cutout
        rotate={index % 2 === 0 ? -2 : 2}
        className="h-[220px] sm:h-[260px] lg:h-[300px] overflow-hidden transition-transform group-hover:-translate-y-2"
      >
        <div className="h-full w-full" style={{ backgroundColor: project.color }} />
      </Cutout>
      <h3 className="mt-6 font-display text-4xl">
        {project.title} <span className="text-brand-blue italic">{project.year}</span>
      </h3>
      <p className="mt-1 text-sm text-neutral-600">{project.category}</p>
    </Link>
  );
}