import { combo, menu, rupees } from "@/content/site";
import { Button } from "@/components/ui/Button";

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
    <section id="combo" aria-labelledby="combo-title" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24">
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
        </div>

        <div className="mx-auto w-full max-w-sm bg-white p-6 text-ink sm:p-8 md:rotate-2">
          <p className="font-display text-2xl font-bold">For example</p>
          <dl className="mt-5 space-y-3 text-lg">
            {lines.map((line) => (
              <div key={line.name} className="flex justify-between gap-4">
                <dt>{line.name}</dt>
                <dd className="tabular-nums">{rupees(line.price)}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 border-t-2 border-dashed border-line pt-3 text-muted">
              <dt>Bought separately</dt>
              <dd className="tabular-nums">{rupees(separately)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 font-bold">
              <dt>With the combo</dt>
              <dd className="bg-tomato px-2.5 py-1 text-2xl tabular-nums text-white">
                {rupees(combo.price)}
              </dd>
            </div>
          </dl>
          <Button href="#menu" className="mt-7 w-full">
            Pick your pair
          </Button>
        </div>
      </div>
    </section>
  );
}
