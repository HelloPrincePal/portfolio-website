import { resumeHref, socials } from "@/lib/social";
import { socialIcons } from "@/components/ui/SocialIcons";
import { Pill } from "@/components/ui/Pill";

export function ResumeButton() {
  return <Pill href={resumeHref}>View Resume</Pill>;
}

/** Round dark icon buttons: LinkedIn, GitHub, Instagram, X, email. */
export function SocialRow({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map((s) => (
        <li key={s.id}>
          <a
            href={s.href}
            target={s.id === "mail" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={s.name}
            title={s.name}
            data-cursor
            className="grid size-12 place-items-center rounded-full bg-ink text-sky transition-[transform,background-color] duration-300 ease-(--ease-out-back) hover:-translate-y-1 hover:bg-black hover:text-white"
          >
            {socialIcons[s.id]}
          </a>
        </li>
      ))}
    </ul>
  );
}

export const closing = { line1: "You’ve reached the end.", line2: "Thank you for stopping by." };
