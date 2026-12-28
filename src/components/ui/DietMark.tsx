import type { Diet } from "@/content/site";

const labels: Record<Diet, string> = { veg: "Vegetarian", egg: "Contains egg" };

/** Square mark used on Indian menus: a dot for veg, a ring for egg. */
export function DietMark({ diet, showLabel = false }: { diet: Diet; showLabel?: boolean }) {
  const colour = diet === "veg" ? "text-green-700" : "text-amber-700";
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 16 16" className={`size-4 shrink-0 ${colour}`} aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        {diet === "veg" ? (
          <circle cx="8" cy="8" r="3.5" fill="currentColor" />
        ) : (
          <circle cx="8" cy="8" r="2.75" fill="none" stroke="currentColor" strokeWidth="1.75" />
        )}
      </svg>
      <span className={showLabel ? undefined : "sr-only"}>{labels[diet]}</span>
    </span>
  );
}
