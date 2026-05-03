"use client";

export function AuroraBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="aurora-blob absolute -left-1/4 top-0 h-[min(70vh,520px)] w-[min(90vw,720px)] rounded-full bg-[radial-gradient(circle_at_center,var(--lavender)_0%,transparent_65%)] opacity-40" />
      <div
        className="aurora-blob absolute -right-1/4 top-1/4 h-[min(60vh,480px)] w-[min(85vw,640px)] rounded-full bg-[radial-gradient(circle_at_center,var(--cyan)_0%,transparent_70%)] opacity-35 [animation-delay:-6s]"
        style={{ animationDelay: "-6s" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,126,255,0.12),transparent_55%)]" />
    </div>
  );
}
