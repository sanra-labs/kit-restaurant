import { combo, menu, photos, rupees } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";

function priceOf(name: string) {
  const item = menu.flatMap((group) => group.items).find((entry) => entry.name === name);
  if (!item) throw new Error(`"${name}" is not on the menu`);
  return item.price;
}

export function Combo() {
  const { coffee, bake } = combo.example;
  const lines = [coffee, bake].map((name) => ({ name, price: priceOf(name) }));
  const separately = lines.reduce((sum, line) => sum + line.price, 0);

  return (
    <section id="combo" aria-labelledby="combo-title" className="overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[5fr_7fr] lg:items-center">
        <div>
          <p className="text-lg font-semibold text-sun">{combo.name}</p>
          <h2
            id="combo-title"
            className="mt-3 font-display text-4xl font-bold leading-none tracking-tight sm:text-6xl"
          >
            {combo.titleLines.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h2>
          <p className="mt-5 font-display text-8xl font-extrabold leading-none tracking-tight text-sun sm:text-9xl">
            {rupees(combo.price)}
          </p>
          <p className="mt-5 text-xl font-semibold">{combo.when}</p>
          <p className="mt-2 text-white/85">{combo.terms}</p>
          <Button href="#menu" variant="sun" className="mt-8">
            Pick your pair
          </Button>
        </div>

        <div className="relative pb-44 sm:pb-16">
          <Photo
            photo={photos.combo}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="aspect-[5/4] w-full rounded-lg"
          />
          <div className="absolute bottom-0 right-4 w-[min(17rem,calc(100%-2rem))] rotate-3 bg-white p-5 text-ink shadow-xl sm:right-8 sm:w-72">
            <p className="font-display text-xl font-bold">For example</p>
            <dl className="mt-3 space-y-2">
              {lines.map((line) => (
                <div key={line.name} className="flex justify-between gap-4">
                  <dt>{line.name}</dt>
                  <dd className="tabular-nums">{rupees(line.price)}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 border-t-2 border-dashed border-line pt-2 text-muted">
                <dt>Bought separately</dt>
                <dd className="tabular-nums">{rupees(separately)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 font-bold">
                <dt>With the combo</dt>
                <dd className="bg-tomato px-2 py-0.5 text-xl tabular-nums text-white">
                  {rupees(combo.price)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
