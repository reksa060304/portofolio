import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CutoutProps = {
  rotate?: number;
  className?: string;
  children: ReactNode;
};

export function Cutout({ rotate = 0, className, children }: CutoutProps) {
  return (
    <div
      className={cn(
        "border-2 border-ink bg-white [filter:drop-shadow(10px_12px_0_#E8FF6B)]",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </div>
  );
}
