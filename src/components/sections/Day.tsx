import { day } from "@/content/site";
import { NowTag } from "@/components/NowTag";

const looks = {
  morning: { panel: "bg-sun-soft text-ink", sun: "text-sun", hill: "text-glaze", y: 128 },
  afternoon: { panel: "bg-sun text-ink", sun: "text-tomato", hill: "text-glaze", y: 62 },
  evening: { panel: "bg-ink text-white", sun: "text-bun", hill: "text-ink-soft", y: 150 },
} as const;

export function Day() {
  return (
    <section aria-labelledby="day-title">
      <h2 id="day-title" className="sr-only">
        {day.title}
      </h2>
      <ol className="grid md:grid-cols-3">
        {day.parts.map((part) => {
          const look = looks[part.key];
          return (
            <li key={part.key} className={`relative flex flex-col overflow-hidden ${look.panel}`}>
              <div className="px-4 pt-12 sm:px-8 md:pt-16">
                <p className="flex items-center gap-3 font-display text-5xl font-extrabold tracking-tight lg:text-6xl">
                  {part.time}
                  <NowTag from={part.from} to={part.to} />
                </p>
                <h3 className="mt-4 font-display text-2xl font-bold">{part.title}</h3>
                <p className="mt-2 max-w-sm text-lg text-pretty">{part.text}</p>
              </div>
              <svg
                viewBox="0 0 400 190"
                preserveAspectRatio="xMidYMax slice"
                aria-hidden="true"
                className="mt-auto block h-44 w-full md:h-56"
              >
                <circle
                  cx="270"
                  cy={look.y}
                  r="46"
                  fill="currentColor"
                  className={`${look.sun} sun-drift`}
                />
                <path
                  d="M0 190v-32c60-26 120-26 200-6s140 18 200-6v44Z"
                  fill="currentColor"
                  className={look.hill}
                />
              </svg>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
