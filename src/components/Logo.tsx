import { cn } from "@/lib/utils";

type Props = { className?: string };

export function Logo({ className }: Props) {
  return (
    <img
      src="/logo-sun.svg"
      alt=""
      width={64}
      height={64}
      className={cn(
        "size-14 transition-transform duration-500 hover:rotate-45 motion-reduce:transition-none md:size-16",
        className,
      )}
    />
  );
}