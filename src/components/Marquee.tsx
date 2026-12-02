const items = ["React", "TypeScript", "Tailwind", "GSAP", "Supabase", "UI Design"];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ink py-4 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-10 pr-10 font-display text-5xl md:text-7xl"
          >
            {[...items, ...items].map((item, i) => (
              <span key={i} className="whitespace-nowrap">
                {item} <span className="text-lime">✻</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}