import { DemoNote } from "@/components/DemoNote";
import { Icon } from "@/components/ui/Icon";

const item =
  "flex h-16 w-full flex-col items-center justify-center gap-0.5 text-sm font-semibold -outline-offset-4";

/** Fixed quick actions on phones. The footer has matching bottom padding. */
export function MobileBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-3">
        <li>
          <a href="#menu" className={item}>
            <Icon name="menu" />
            Menu
          </a>
        </li>
        <li>
          <a href="#reserve" className={`${item} bg-ink text-white`}>
            <Icon name="table" />
            Reserve
          </a>
        </li>
        <li>
          <DemoNote note="whatsapp" className={item}>
            <Icon name="whatsapp" />
            WhatsApp
          </DemoNote>
        </li>
      </ul>
    </nav>
  );
}
