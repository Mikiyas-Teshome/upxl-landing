export function GridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.28]"
      style={{
        backgroundImage: `
          linear-gradient(var(--color-border) 1px, transparent 1px),
          linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
        `,
        backgroundSize: "64px 64px",
        maskImage: "radial-gradient(ellipse 85% 85% at 50% 40%, black, transparent)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 85% at 50% 40%, black, transparent)",
      }}
    />
  );
}
