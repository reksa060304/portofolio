import { Link, type LinkProps } from "react-router";
import { cn } from "@/lib/utils";
import { ovalClasses, type OvalVariant } from "./OvalButton";

type Props = LinkProps & { variant?: OvalVariant };

export function OvalLink({ variant = "outlined", className, ...props }: Props) {
  return <Link className={cn(ovalClasses(variant), className)} {...props} />;
}