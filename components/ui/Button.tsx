import { cn } from "@/lib/utils";
import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "ghost" | "light" | "outline";
type ButtonSize = "default" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover hover:shadow-[0_0_32px_rgba(21,128,61,0.45)]",
  ghost:
    "border border-border bg-transparent text-text-secondary hover:border-border-strong hover:text-text",
  light: "bg-white text-bg hover:bg-white/92 hover:shadow-[0_8px_32px_rgba(255,255,255,0.12)]",
  outline:
    "border border-white/20 bg-transparent text-text hover:border-white/35 hover:bg-white/[0.04]",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-[15px]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50";

export function buttonVariants({
  variant = "primary",
  size = "default",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
} = {}) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size]);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
