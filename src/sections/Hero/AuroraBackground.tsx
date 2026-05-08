"use client";

export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="aurora-blob-a absolute -left-1/4 top-0 h-[min(70vh,520px)] w-[min(90vw,720px)] rounded-full bg-[radial-gradient(circle_at_center,var(--brand-lavender)_0%,transparent_65%)] opacity-40 blur-3xl will-change-transform" />
      <div
        className="aurora-blob-b absolute -right-1/4 top-1/4 h-[min(60vh,480px)] w-[min(85vw,640px)] rounded-full bg-[radial-gradient(circle_at_center,var(--brand-cyan)_0%,transparent_70%)] opacity-35 blur-3xl will-change-transform"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-[0.06] bg-[url('/file-grain.svg')] bg-repeat [background-size:256px_256px]"
      />
    </div>
  );
}
