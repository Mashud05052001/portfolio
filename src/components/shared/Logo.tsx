/** The MRM monogram: two matching peaks around an open R. */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 275 100"
      aria-hidden
      fill="none"
      strokeWidth={17}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path
        className="stroke-fg"
        d="M9 91 29 9 51 60 73 9 93 91M182 91 202 9 224 60 246 9 266 91"
      />
      <path
        className="stroke-accent"
        d="M118 9H138A23 23 0 0 1 138 55H118V91M140 55 159 91"
      />
    </svg>
  );
}
