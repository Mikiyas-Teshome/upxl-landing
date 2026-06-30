import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  as?: "section" | "div";
};

export function SectionShell({
  id,
  children,
  className,
  innerClassName,
  as: Tag = "section",
}: SectionShellProps) {
  return (
    <Tag id={id} className={cn("relative z-[2] px-8 py-24 lg:px-20 lg:py-30", className)}>
      <div className={cn("mx-auto max-w-7xl", innerClassName)}>{children}</div>
    </Tag>
  );
}
