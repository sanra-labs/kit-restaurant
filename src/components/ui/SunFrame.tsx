const rays = [8, 28, 48, 69, 90, 111, 132, 152, 172].map((degrees, index) => {
  const angle = (degrees * Math.PI) / 180;
  const point = (radius: number) =>
    `${(400 - radius * Math.cos(angle)).toFixed(1)} ${(400 - radius * Math.sin(angle)).toFixed(1)}`;
  return { d: `M${point(328)}L${point(384)}`, delay: `${150 + index * 60}ms` };
});

/** The brand shape: a photo cropped to a rising sun, with drawn rays around it. */
export function SunFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[800/715] ${className}`}>
      <svg viewBox="0 0 800 715" aria-hidden="true" className="absolute inset-0 size-full">
        {rays.map((ray) => (
          <path
            key={ray.d}
            d={ray.d}
            strokeWidth="19"
            strokeLinecap="round"
            style={{ animationDelay: ray.delay }}
            className="stroke-ink motion-safe:animate-ray"
          />
        ))}
      </svg>
      <div className="absolute inset-x-[13.5%] bottom-0 top-[15%] overflow-hidden rounded-t-full motion-safe:animate-rise">
        {children}
      </div>
    </div>
  );
}
