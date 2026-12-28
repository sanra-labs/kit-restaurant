import { site } from "@/content/site";
import { ComboClock } from "@/components/ComboClock";
import { BunArt } from "@/components/ui/BunArt";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-sun">
      <div className="mx-auto grid max-w-6xl px-4 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[7fr_6fr] lg:gap-8">
        <div className="lg:pb-24">
          <h1
            id="hero-title"
            className="font-display text-[3.25rem] font-extrabold leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl"
          >
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg text-pretty sm:text-xl">{site.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#menu">See the menu</Button>
            <Button href="#reserve" variant="outline">
              Reserve a table
            </Button>
          </div>
          <div className="mt-8">
            <ComboClock />
          </div>
        </div>
        <BunArt className="mx-auto mt-10 w-full max-w-xl self-end lg:mt-0 lg:w-[118%] lg:max-w-none" />
      </div>
    </section>
  );
}
