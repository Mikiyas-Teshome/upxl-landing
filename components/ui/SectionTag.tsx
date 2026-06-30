import { cn } from "@/lib/utils";

type SectionTagProps = {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
};

export function SectionTag({ children, className, centered }: SectionTagProps) {
  return (
    <p
      className={cn(
        "mb-5 flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary",
        centered && "justify-center",
        className,
      )}
    >
      <span className="h-px w-6 bg-primary" aria-hidden />
      {children}
    </p>
  );
}
