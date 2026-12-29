import { faqs } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-sun-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[5fr_7fr]">
        <SectionHeading id="faq-title" title="Good to know" />
        <div className="border-t-2 border-ink">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-ink/20">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Icon name="plus" className="size-6 shrink-0 group-open:hidden" />
                <Icon name="minus" className="hidden size-6 shrink-0 group-open:block" />
              </summary>
              <p className="max-w-prose pb-5 text-lg text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
