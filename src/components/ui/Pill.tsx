import type { ReactNode } from "react";

export function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`block w-fit rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium tracking-wider text-[var(--brand-lavender)] ${className}`}
    >
      {children}
    </span>
  );
}
