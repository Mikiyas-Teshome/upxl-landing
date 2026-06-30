"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const waitlistSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type WaitlistFormData = z.infer<typeof waitlistSchema>;

type WaitlistFormProps = {
  className?: string;
  buttonLabel?: string;
  inputId?: string;
  onSuccess?: () => void;
};

export function WaitlistForm({
  className,
  buttonLabel = "Get Early Access →",
  inputId = "waitlist-email",
  onSuccess,
}: WaitlistFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistSchema),
  });

  const onSubmit = async (data: WaitlistFormData) => {
    // TODO: POST /api/waitlist
    console.log("Waitlist signup:", data.email);
    await new Promise((r) => setTimeout(r, 400));
    setSubmitted(true);
    onSuccess?.();
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/10 px-5 py-3.5 font-mono text-sm text-primary",
          className,
        )}
      >
        ✓ You&apos;re on the list — we&apos;ll email you when early access opens.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("flex flex-col gap-2 sm:flex-row", className)}
      noValidate
    >
      <div className="flex-1">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="your@email.com"
          className="w-full rounded-md border border-border-strong bg-surface px-4 py-3 font-body text-[15px] text-text outline-none transition-colors placeholder:text-text-muted focus:border-primary focus:ring-[3px] focus:ring-primary/12"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1.5 font-mono text-xs text-skip">{errors.email.message}</p>
        )}
      </div>
      <Magnetic>
        <Button type="submit" size="lg" disabled={isSubmitting} className="shrink-0">
          {isSubmitting ? "Joining…" : buttonLabel}
        </Button>
      </Magnetic>
    </form>
  );
}
