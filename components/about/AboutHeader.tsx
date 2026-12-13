import { Sparkle } from "@/components/ui/Sparkle";

export function AboutHeader({ align = "center" }: { align?: "center" | "left" }) {
  return (
    <header className={align === "center" ? "text-center" : ""}>
      <h2 className="display inline-flex items-center gap-3 text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]">
        About Me <Sparkle className="size-[0.55em]" />
      </h2>
      <p className={`mt-4 max-w-xl text-lg text-ink-soft md:text-xl ${align === "center" ? "mx-auto" : ""}`}>
        Stories, songs and other things that don’t fit on a résumé.
      </p>
    </header>
  );
}
