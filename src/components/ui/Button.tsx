type Variant = "dark" | "outline" | "sun";

const styles: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-ink-soft",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  sun: "bg-sun text-ink hover:bg-white",
};

/** Shared look for links and real buttons. */
export function buttonClass(variant: Variant = "dark", className = "") {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 text-base font-semibold transition-colors ${styles[variant]} ${className}`;
}

export function Button({
  href,
  variant,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className={buttonClass(variant, className)}>
      {children}
    </a>
  );
}
