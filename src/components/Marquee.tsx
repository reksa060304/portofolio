import { Fragment } from "react";
import { cn } from "@/lib/utils";

const items = ["React", "TypeScript", "Tailwind", "GSAP", "Supabase", "UI Design"];

function Separator() {
  return (
    <span aria-hidden="true" className="text-lime">
      ✻
    </span>
  );
}

type RowProps = { reverse?: boolean; outline?: boolean };

function MarqueeRow({ reverse, outline }: RowProps) {
  return (
    <div className="group flex overflow-hidden">
      <div
        className={cn(
          "flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-[0.5em] pr-[0.5em] font-display text-[clamp(2rem,5vw,4rem)] leading-none uppercase"
          >
            {[...items, ...items].map((item, i) => (
              <Fragment key={i}>
                <span
                  className={cn(
                    "whitespace-nowrap",
                    outline && "text-transparent [-webkit-text-stroke:2px_white]",
                  )}
                >
                  {item}
                </span>
                <Separator />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <div
      className="space-y-4 border-y-2 border-ink bg-ink py-6 text-white md:space-y-6 md:py-8"
      aria-hidden="true"
    >
      <MarqueeRow outline />
      <MarqueeRow reverse outline />
    </div>
  );
}