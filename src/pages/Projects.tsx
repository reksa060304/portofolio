import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { OvalButton } from "@/components/OvalButton";

const filters = ["All", "Web", "Mobile", "UI"] as const;
type Filter = (typeof filters)[number];

export default function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <main className="mx-auto max-w-[1200px] px-6 pt-12 md:px-10 md:pt-16">
      <h1 className="font-display text-display">
        Pro<span className="text-brand-blue italic">jects</span>
      </h1>

      <div className="mt-10 flex flex-wrap gap-4" role="group" aria-label="Filter kategori">
        {filters.map((f) => (
          <OvalButton
            key={f}
            variant={active === f ? "filled" : "outlined"}
            aria-pressed={active === f}
            className="min-h-11 px-6 text-xl sm:min-h-12 sm:px-8 sm:text-2xl"
            onClick={() => setActive(f)}
          >
            {f}
          </OvalButton>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-14 text-lg">Belum ada proyek di kategori ini.</p>
      ) : (
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}