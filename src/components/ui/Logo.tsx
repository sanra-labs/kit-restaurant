import { site } from "@/content/site";

/** A bun drawn like a rising sun. Also used as the map pin in the Visit section. */
export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 35a15 15 0 0 1 30 0Z" fill="currentColor" />
      <path d="M24 12V6M10.5 18.5 6 14M37.5 18.5 42 14M2 43h44" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="size-9" />
      <span className="whitespace-nowrap font-display text-2xl font-bold tracking-tight">
        {site.name}
      </span>
    </span>
  );
}
