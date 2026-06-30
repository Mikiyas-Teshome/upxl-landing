import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

const SIZES = {
  sm: { height: 28, className: "h-7" },
  md: { height: 36, className: "h-9" },
  lg: { height: 52, className: "h-[52px]" },
} as const;

type LogoProps = {
  className?: string;
  size?: keyof typeof SIZES;
  href?: string;
};

export function Logo({ className, size = "md", href = "/" }: LogoProps) {
  const { height, className: sizeClass } = SIZES[size];

  const image = (
    <Image
      src="/images/upxl-logo.png"
      alt="UPXL"
      width={Math.round(height * 3.2)}
      height={height}
      priority={size !== "sm"}
      className={cn("w-auto object-contain", sizeClass, className)}
    />
  );

  if (!href) return image;

  return (
    <Link href={href} className="inline-flex shrink-0 items-center" data-interactive>
      {image}
    </Link>
  );
}
