import type { ReactNode } from "react";

export function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`rounded-full border border-[var(--lavender)]/50 bg-[var(--lavender)]/15 px-3 py-1 text-sm font-medium text-[var(--lavender)] ${className}`}
    >
      {children}
    </span>
  );
}
