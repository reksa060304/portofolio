import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type OvalVariant = "filled" | "outlined";

export function ovalClasses(variant: OvalVariant = "outlined") {
  return cn(
    "inline-flex min-h-14 items-center justify-center rounded-[50%] border-2 border-ink px-10 font-display text-3xl transition-transform hover:scale-105 hover:-rotate-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue",
    variant === "filled" ? "bg-ink text-white" : "bg-white text-ink",
  );
}

type Props = ComponentProps<"button"> & { variant?: OvalVariant };

export function OvalButton({ variant = "outlined", className, ...props }: Props) {
  return <button className={cn(ovalClasses(variant), className)} {...props} />;
}