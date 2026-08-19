type Tone = "ivory" | "champagne" | "sage" | "dusty" | "blush";

type Props = {
  /** Describes the photo that will replace this frame. */
  label: string;
  /** CSS aspect-ratio value. Ignored when `fill` is set. */
  ratio?: string;
  tone?: Tone;
  /** Fill the parent element instead of using an aspect ratio. */
  fill?: boolean;
  className?: string;
  /** Hide the small "photo placeholder" caption (used on dense grids). */
  quiet?: boolean;
};

const tones: Record<Tone, string> = {
  ivory: "linear-gradient(150deg, #f6f1e8 0%, #fdfbf7 45%, #ece5d8 100%)",
  champagne: "linear-gradient(150deg, #f0e2c4 0%, #e8d9bb 55%, #d6c29a 100%)",
  sage: "linear-gradient(150deg, #e0e5d9 0%, #d5dace 55%, #bfc7b5 100%)",
  dusty: "linear-gradient(150deg, #dce4e5 0%, #cbd6d7 55%, #b2c0c1 100%)",
  blush: "linear-gradient(150deg, #eee0d8 0%, #e4d1c7 55%, #d2b8ac 100%)",
};

const inkOn: Record<Tone, string> = {
  ivory: "#a2957f",
  champagne: "#907542",
  sage: "#6d7565",
  dusty: "#647375",
  blush: "#96705f",
};

/**
 * Stand-in for footage stills that do not exist yet. Every frame on the site
 * uses this so Joey's real photos drop in one for one later.
 */
export default function PlaceholderImage({
  label,
  ratio = "4/5",
  tone = "ivory",
  fill = false,
  className = "",
  quiet = false,
}: Props) {
  const ink = inkOn[tone];

  return (
    <div
      className={`grain isolate overflow-hidden ${fill ? "absolute inset-0 h-full w-full" : "relative"} ${className}`}
      style={{
        background: tones[tone],
        ...(fill ? {} : { aspectRatio: ratio }),
      }}
      role="img"
      aria-label={`Photo placeholder: ${label}`}
    >
      <div
        className="pointer-events-none absolute inset-3 border sm:inset-5"
        style={{ borderColor: ink, opacity: 0.28 }}
      />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
        <p
          className="font-display text-3xl italic opacity-50"
          style={{ color: ink }}
        >
          jb
        </p>
        <p className="label max-w-[22ch] leading-relaxed" style={{ color: ink }}>
          {label}
        </p>
        {!quiet && (
          <p
            className="text-[10px] tracking-[0.22em] uppercase"
            style={{ color: ink, opacity: 0.6 }}
          >
            Photo placeholder
          </p>
        )}
      </div>
    </div>
  );
}
