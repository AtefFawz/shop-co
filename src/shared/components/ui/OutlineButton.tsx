import type { ButtonHTMLAttributes } from "react";

/**
 * Pill-shaped outline call-to-action. Pure CSS: the hover/focus highlight is a border-color and
 * shadow transition, so it costs nothing while idle (no canvas, no animation loop).
 */
export default function OutlineButton({
  className = "",
  type = "button",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={`inline-flex min-w-55 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-transparent px-10 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-primary shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus active:translate-y-0 active:scale-[0.98] disabled:cursor-default disabled:opacity-55 motion-reduce:transition-none ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
