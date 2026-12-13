/** Four-point sparkle/star icon. Inherits text colour; spins a quarter turn when its parent has the `group` class and is hovered. */
export function Sparkle({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`${className} shrink-0 fill-current transition-transform duration-500 ease-(--ease-out-back) group-hover:rotate-90 group-hover:scale-110`}
    >
      <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
    </svg>
  );
}
