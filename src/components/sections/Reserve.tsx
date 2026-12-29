import { reserve } from "@/content/site";
import { DemoNote } from "@/components/DemoNote";
import { ReserveForm } from "@/components/ReserveForm";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Reserve() {
  return (
    <section id="reserve" aria-labelledby="reserve-title" className="bg-sun">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2
            id="reserve-title"
            className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-7xl"
          >
            {reserve.title}
          </h2>
          <p className="mt-6 max-w-md text-lg text-pretty">{reserve.text}</p>
          <DemoNote note="whatsapp" className={buttonClass("outline", "mt-6")}>
            <Icon name="whatsapp" />
            Ask on WhatsApp
          </DemoNote>
        </div>
        <ReserveForm />
      </div>
    </section>
  );
}
