import { site, visit } from "@/content/site";
import { DemoNote } from "@/components/DemoNote";
import { buttonClass } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Striped café awning along the top edge of the section. */
function Awning() {
  return (
    <svg aria-hidden="true" className="block h-16 w-full md:h-20">
      <defs>
        <pattern id="awning" width="96" height="80" patternUnits="userSpaceOnUse">
          <path d="M0 0h48v40a24 24 0 0 1-48 0Z" className="fill-sun" />
          <path d="M48 0h48v40a24 24 0 0 1-48 0Z" className="fill-paper" />
        </pattern>
      </defs>
      <rect width="100%" height="80" fill="url(#awning)" />
    </svg>
  );
}

/** Drawn map with invented streets – the address is a sample. */
function StreetMap() {
  return (
    <svg
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="h-full min-h-72 w-full rounded-lg bg-ink-soft"
    >
      <g fill="none" strokeLinecap="round" className="stroke-ink">
        <path d="M-20 300C140 260 300 320 620 230" strokeWidth="38" />
        <path d="M190-20C210 140 150 260 230 440" strokeWidth="28" />
        <path d="M430-20C400 120 470 240 420 440" strokeWidth="28" />
        <path d="M-20 110C120 130 330 70 620 100M80 110C90 170 70 230 90 285" strokeWidth="16" />
      </g>
      <path d="M40 160h100v70H40zM500 300h90v80h-90z" className="fill-ink" opacity="0.5" />
      <g transform="translate(262 150)">
        <circle cx="48" cy="48" r="58" className="fill-sun" />
        <path d="M28 98h40L48 128Z" className="fill-sun" />
        <g
          transform="translate(18 14) scale(1.25)"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-ink"
        >
          <path d="M9 35a15 15 0 0 1 30 0Z" className="fill-ink" />
          <path d="M24 12V6M10.5 18.5 6 14M37.5 18.5 42 14M2 43h44" />
        </g>
      </g>
    </svg>
  );
}

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-ink text-white">
      <Awning />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-2 md:pb-24 md:pt-16">
        <div>
          <SectionHeading id="visit-title" title={visit.title} />
          <dl className="mt-8 space-y-4 text-lg">
            {visit.hours.map((entry) => (
              <div key={entry.label}>
                <dt className="font-semibold text-sun">{entry.label}</dt>
                <dd>{entry.time}</dd>
              </div>
            ))}
            <div>
              <dt className="font-semibold text-sun">Address</dt>
              <dd>
                {site.contact.address}
                <span className="block text-base text-white/80">{visit.addressNote}</span>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-sun">Say hello</dt>
              <dd>
                {site.contact.email}
                <span className="block">{site.contact.phone}</span>
              </dd>
            </div>
          </dl>
          <DemoNote note="directions" className={buttonClass("sun", "mt-8")}>
            Get directions
          </DemoNote>
        </div>
        <StreetMap />
      </div>
    </section>
  );
}
