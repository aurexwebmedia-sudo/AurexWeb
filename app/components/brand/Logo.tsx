import { Link } from "react-router";

import { cn } from "~/lib/utils";

type LogoProps = {
  to?: string;
  variant?: "light" | "dark";
  showWordmark?: boolean;
  className?: string;
};

function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <path
        d="M12 54 L32 10 L36 10 L18 54 Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path d="M34 10 L52 54 L44 54 L30 18 Z" fill="currentColor" />
      <path d="M36 28 L48 54 L41 54 L32 32 Z" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function Logo({
  to = "/",
  variant = "dark",
  showWordmark = true,
  className,
}: LogoProps) {
  const tone = variant === "light" ? "text-stone" : "text-ink";

  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-3 no-underline",
        tone,
        className,
      )}
      aria-label="Aurex Advisors"
    >
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-md border p-1.5",
          variant === "light"
            ? "border-gold/40 text-gold"
            : "border-ink/15 text-ink",
        )}
      >
        <Mark />
      </span>
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[0.95rem] font-normal tracking-[0.28em] uppercase">
            Aurex
          </span>
          <span
            className={cn(
              "mt-1 font-sans text-[0.62rem] font-medium tracking-[0.42em] uppercase",
              variant === "light" ? "text-stone/70" : "text-ink/55",
            )}
          >
            Advisors
          </span>
        </span>
      ) : null}
    </Link>
  );
}
