import { cn } from "@/lib/utils";

type BadgeVariant = "go" | "review" | "skip" | "ai" | "core";

const variantClasses: Record<BadgeVariant, string> = {
  go: "bg-primary-muted text-primary",
  review: "bg-review/12 text-review",
  skip: "bg-skip/12 text-skip",
  ai: "bg-ai/12 text-ai",
  core: "bg-primary-muted text-primary",
};

type BadgeProps = {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
};

export function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
