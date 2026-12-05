import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";
import { OvalLink } from "@/components/OvalLink";
import { ovalClasses } from "@/components/OvalButton";

gsap.registerPlugin(useGSAP);

export default function Home() {
  const featured = projects.slice(0, 3);
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // hormati pengguna yang mematikan animasi di perangkatnya
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from("[data-reveal]", { yPercent: 135, duration: 1, stagger: 0.15 })
        .from(
          "[data-pop]",
          { rotate: -8, scale: 0.8, duration: 0.7, ease: "back.out(2.5)" },
          "-=0.5",
        )
        .from("[data-fade]", { y: 24, autoAlpha: 0, duration: 0.7 }, "-=0.5");
    },
    { scope: heroRef },
  );

  return (
    <main>
      <section
        ref={heroRef}
        className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-[1200px] flex-col items-center justify-center px-6 pb-10 text-center md:px-10"
      >
        <h1 className="font-display text-balance">
          <span className="block overflow-hidden pt-[0.05em] pb-[0.25em] -mb-[0.15em] text-hero">
            <span data-reveal className="block  ">
              Hi, I'm {site.nickname}
            </span>
          </span>
          <span className="block overflow-hidden pt-[0.12em] pb-[0.25em] -mb-[0.15em]">
            <span
              data-reveal
              className="block text-[clamp(2rem,4vw,6rem)] text-brand-blue italic"
            >
              <span data-pop className="inline-block">
                {site.role}
              </span>
            </span>
          </span>
        </h1>

        <div data-fade className="mt-10 flex flex-wrap justify-center gap-4 md:gap-6">
          <OvalLink to="/projects">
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
          Let's Work <span className="text-brand-blue italic">Together</span>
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