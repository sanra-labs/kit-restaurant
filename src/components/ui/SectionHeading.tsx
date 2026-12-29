export function SectionHeading({
  id,
  title,
  text,
  onDark = false,
}: {
  id: string;
  title: string;
  text?: string;
  onDark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className="font-display text-4xl font-bold leading-none tracking-tight text-balance sm:text-6xl"
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg text-pretty ${onDark ? "text-white/85" : "text-muted"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
