const rays = [14, 36, 58, 80, 100, 122, 144, 166].map((degrees) => {
  const angle = (degrees * Math.PI) / 180;
  const point = (radius: number) =>
    `${(320 - radius * Math.cos(angle)).toFixed(1)} ${(400 - radius * 0.92 * Math.sin(angle)).toFixed(1)}`;
  return `M${point(268)}L${point(322)}`;
});

/** Hero drawing: the Sunny Bun coming up over the edge of the section. */
export function BunArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-12 0 664 400" aria-hidden="true" className={className}>
      <path d={rays.join("")} className="stroke-ink" strokeWidth="18" strokeLinecap="round" />
      <g className="motion-safe:animate-rise">
        <path d="M90 400C90 268 188 178 320 178s230 90 230 222v60H90Z" className="fill-bun" />
        <path
          d="M108 330C134 234 216 178 320 178s186 56 212 152c-14 26-44 24-56 2-14-26-46-22-54 6-10 34-58 34-68 0-8-26-44-28-54-2-12 32-62 30-72-2-8-26-42-28-56-4-12 22-52 24-64 0Z"
          className="fill-glaze"
        />
        <path
          d="M196 262c24-26 54-42 88-48"
          className="stroke-white"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
        <path
          d="m330 222 22 10M392 238l12 20M352 268l24-6M440 276l20 14M262 268l18 14M300 252l2-22"
          className="stroke-tomato"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
