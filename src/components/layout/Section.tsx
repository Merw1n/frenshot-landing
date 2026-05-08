import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  borderTop = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  borderTop?: boolean;
}) {
  return (
    <section
      id={id}
      className={`px-4 py-20 md:px-6 ${borderTop ? "border-t border-[var(--border)]" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
