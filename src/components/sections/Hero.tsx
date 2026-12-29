import { photos, site } from "@/content/site";
import { ComboClock } from "@/components/ComboClock";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { SunFrame } from "@/components/ui/SunFrame";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-sun">
      <div className="mx-auto grid max-w-6xl px-4 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[6fr_7fr] lg:gap-4">
        <div className="lg:self-center lg:pb-16">
          <h1
            id="hero-title"
            className="font-display text-[3.25rem] font-extrabold leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-[5.25rem]"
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
          <div className="mt-6">
            <ComboClock />
          </div>
        </div>
        <SunFrame className="mx-auto mt-10 w-full max-w-2xl self-end lg:mt-0 lg:w-[112%] lg:max-w-none">
          <Photo
            photo={photos.heroBun}
            priority
            sizes="(min-width: 1024px) 540px, (min-width: 672px) 490px, 73vw"
            className="size-full"
          />
        </SunFrame>
      </div>
    </section>
  );
}
