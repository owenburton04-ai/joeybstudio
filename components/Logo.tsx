import Link from "next/link";

/**
 * Primary lockup: first word in italic serif, second roman, with FILMS small
 * and wide-tracked beneath.
 */
export default function Logo({
  className = "",
  size = "md",
  href = "/",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string | null;
}) {
  const scale = {
    sm: { top: "text-xl sm:text-2xl", bottom: "text-[8px]" },
    md: { top: "text-3xl sm:text-4xl", bottom: "text-[9px]" },
    lg: { top: "text-5xl sm:text-6xl", bottom: "text-[11px]" },
  }[size];

  const mark = (
    <span
      className={`inline-flex flex-col items-center leading-none ${className}`}
    >
      <span className={`font-display font-normal lowercase ${scale.top}`}>
        <em className="italic">joey</em> ballard
      </span>
      <span
        className={`mt-2 font-sans tracking-[0.55em] uppercase ${scale.bottom} pl-[0.55em]`}
      >
        Films
      </span>
    </span>
  );

  if (!href) return mark;

  return (
    <Link href={href} aria-label="Joey Ballard Films, home">
      {mark}
    </Link>
  );
}
