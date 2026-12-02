import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type StickerProps = {
  children: ReactNode;
  rotate?: number;
  className?: string;
};

export function Sticker({ children, rotate = -6, className }: StickerProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[50%] border-2 border-brand-blue bg-brand-pink px-8 py-2 text-center font-display leading-none text-brand-blue",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}