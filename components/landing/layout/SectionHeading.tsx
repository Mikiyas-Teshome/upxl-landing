import { SectionTag } from "@/components/ui/SectionTag";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  tag: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
  className?: string;
};

export function SectionHeading({
  tag,
  title,
  description,
  centered,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      <SectionTag centered={centered}>{tag}</SectionTag>
      <h2
        className={cn(
          "font-display text-[clamp(1.75rem,3.8vw,3.125rem)] font-extrabold leading-[1.08] tracking-[-0.028em] text-text",
          centered ? "mx-auto mb-4" : "mb-[18px]",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-base leading-relaxed text-text-secondary",
            centered ? "mx-auto mb-16 max-w-[520px]" : "mb-0 max-w-xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
