import type { InputHTMLAttributes } from "react";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", ...rest }: InputProps) {
  return (
    <input
      className={[
        "w-full rounded-xl border px-4 py-3 text-sm outline-none",
        "border-[rgba(255,255,255,0.09)] bg-[#1C1C26]",
        "text-[var(--fg)] placeholder:text-[var(--fg-muted)]/50",
        "transition-[border-color,box-shadow] duration-150",
        "focus:border-[rgba(184,126,255,0.55)] focus:shadow-[0_0_0_3px_rgba(184,126,255,0.12)]",
        "aria-[invalid=true]:border-red-500/60 aria-[invalid=true]:focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
}
