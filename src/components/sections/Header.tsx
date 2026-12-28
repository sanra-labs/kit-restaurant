import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-sun">
      <div className="mx-auto flex h-17 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#main"
          aria-label={`${site.name} – back to top`}
          className="inline-flex min-h-11 items-center"
        >
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center font-semibold decoration-2 underline-offset-8 hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden md:block">
          <Button href="#reserve">Reserve a table</Button>
        </div>
      </div>
    </header>
  );
}
