import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`cursor-pointer border-[1px solid rgba(229, 231, 235, 0.2)] rounded-sm px-4 py-2 font-semibold text-sm bg-gradient-to-r from-[#B87EFF] to-[#00e2e2] text-[var(--bg)] hover:bg-gradient-to-r from-[#D4A7FF] to-[#4DFFFA] transition-all duration-200 active:translate-y-0 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
