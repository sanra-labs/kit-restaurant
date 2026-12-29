"use client";

import { useId, useRef } from "react";
import { demoNotes } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";

/**
 * A button that explains what it would do on a real site. The café is fictional,
 * so nothing here may open a real chat, number or address.
 */
export function DemoNote({
  note,
  className,
  children,
}: {
  note: keyof typeof demoNotes;
  className?: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { title, text } = demoNotes[note];

  return (
    <>
      <button type="button" className={className} onClick={() => dialog.current?.showModal()}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-2xl bg-white text-left text-ink"
      >
        <div className="p-6 sm:p-8">
          <h2 id={titleId} className="font-display text-2xl font-bold">
            {title}
          </h2>
          <p className="mt-3 text-muted">{text}</p>
          <form method="dialog" className="mt-6">
            <button className={buttonClass("dark")}>Got it</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
