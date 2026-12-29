import { photos, space } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Space() {
  return (
    <section id="space" aria-labelledby="space-title" className="bg-paper">
      <Photo
        photo={photos.window}
        sizes="100vw"
        className="h-[60vw] max-h-[40rem] min-h-72 w-full object-[50%_70%]"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-[5fr_7fr] md:pb-24 md:pt-16">
        <div>
          <SectionHeading id="space-title" title={space.title} text={space.text} />
          <dl className="mt-8 space-y-5">
            {space.seats.map((seat) => (
              <div key={seat.name} className="border-t-2 border-ink pt-3">
                <dt className="font-display text-xl font-bold">{seat.name}</dt>
                <dd className="mt-1 text-muted">{seat.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Photo
          photo={photos.counter}
          sizes="(min-width: 1024px) 640px, (min-width: 768px) 55vw, 100vw"
          className="aspect-[4/3] w-full rounded-lg md:-mt-40 md:border-8 md:border-paper md:self-start"
        />
      </div>
    </section>
  );
}
