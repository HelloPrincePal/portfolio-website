import { clsx } from "clsx";
import type { ComponentProps } from "react";

type Variant = "dark" | "soft" | "nav";

const base =
  "group inline-flex items-center justify-center rounded-pill font-sans font-semibold uppercase tracking-[0.08em] " +
  "[transition:transform_300ms_var(--ease-out-back),background-color_200ms_ease-out] hover:-translate-y-0.5 active:scale-95";

const variants: Record<Variant, string> = {
  dark: "bg-ink text-paper px-7 py-4 text-[0.82rem] font-bold hover:bg-black",
  soft: "bg-sky text-ink px-7 py-4 text-[0.82rem] font-bold hover:bg-[#c5dcf5]",
  nav: "relative bg-ink text-paper px-3.5 py-2.5 text-[0.65rem] sm:px-4 sm:py-3 sm:text-[0.72rem]",
};

export function Pill({
  variant = "dark",
  className,
  ...props
}: { variant?: Variant } & ComponentProps<"a">) {
  return <a data-cursor className={clsx(base, variants[variant], className)} {...props} />;
}
