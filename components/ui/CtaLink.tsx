import Link from "next/link";

import {
  ctaOutline,
  ctaOutlineCompact,
  ctaPrimary,
  ctaSolid,
} from "@/lib/design-system/classes";
import { cn } from "@/lib/utils";

const variants = {
  solid: ctaSolid,
  outline: ctaOutline,
  outlineCompact: ctaOutlineCompact,
  primary: ctaPrimary,
} as const;

type CtaLinkProps = {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
};

export function CtaLink({
  href,
  variant = "solid",
  className,
  children,
}: CtaLinkProps) {
  return (
    <Link href={href} data-interactive className={cn(variants[variant], className)}>
      {children}
    </Link>
  );
}
