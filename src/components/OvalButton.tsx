import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type OvalVariant = "filled" | "outlined";

export function ovalClasses(variant: OvalVariant = "outlined") {
  return cn(
    "inline-flex min-h-14 items-center justify-center rounded-[50%] border-2 border-ink px-10 font-display text-3xl",
    "transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 active:translate-y-0.5",
    "focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-blue",
    "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
    variant === "filled"
      ? "bg-ink text-white shadow-[0_6px_0_0_#0A25FF] hover:shadow-[0_10px_0_0_#0A25FF] active:shadow-[0_2px_0_0_#0A25FF]"
      : "bg-white text-ink shadow-[0_6px_0_0_#0B0B0B] hover:shadow-[0_10px_0_0_#0B0B0B] active:shadow-[0_2px_0_0_#0B0B0B]",
  );
}

type Props = ComponentProps<"button"> & { variant?: OvalVariant };

export function OvalButton({ variant = "outlined", className, ...props }: Props) {
  return <button className={cn(ovalClasses(variant), className)} {...props} />;
}