import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

function CreditLink() {
  return (
    <a
      href={site.credit.href}
      className="font-semibold underline decoration-2 underline-offset-4 hover:no-underline"
    >
      {site.credit.name}
    </a>
  );
}

export function ConceptBar() {
  return (
    <p className="bg-ink px-4 py-2.5 text-center text-sm text-white">
      {site.concept} <CreditLink />.
    </p>
  );
}

export function Footer() {
  return (
    <footer className="bg-sun-soft pb-16 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Logo />
        <p>
          Concept project by <CreditLink />. The café, menu and contact details are fictional.
        </p>
      </div>
    </footer>
  );
}
