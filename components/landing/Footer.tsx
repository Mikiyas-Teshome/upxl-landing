import { Logo } from "@/components/ui/Logo";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative z-[2] flex flex-col items-center justify-between gap-3 border-t border-border px-8 py-9 lg:flex-row lg:px-20">
      <Logo size="sm" />
      <p className="font-mono text-[11px] tracking-wide text-text-muted">
        © {new Date().getFullYear()} {SITE.name} · {SITE.tagline}
      </p>
    </footer>
  );
}
