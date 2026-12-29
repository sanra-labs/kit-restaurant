import { menuIntro } from "@/content/site";
import { MenuList } from "@/components/MenuList";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Menu() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading id="menu-title" title={menuIntro.title} text={menuIntro.text} />
        <MenuList />
      </div>
    </section>
  );
}
