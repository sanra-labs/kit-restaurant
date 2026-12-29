"use client";

import { useSyncExternalStore } from "react";
import { combo } from "@/content/site";
import { comboStatus } from "@/lib/combo";

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 15_000);
  return () => clearInterval(timer);
};
// The text is the snapshot: it only changes when the status does.
const getText = () => comboStatus(new Date()).text;
const getServerText = () => null;

/** Live combo status in Indian time. The built HTML shows the fixed hours until it loads. */
export function ComboClock() {
  const text = useSyncExternalStore(subscribe, getText, getServerText);
  const on = text !== null && comboStatus(new Date()).on;

  return (
    <p
      data-on={on}
      className="inline-flex min-h-11 items-center gap-3 rounded-lg bg-white px-4 py-2 font-semibold"
    >
      <span
        aria-hidden="true"
        className={`size-3 shrink-0 rounded-full border-2 ${on ? "border-green-700 bg-green-700" : "border-ink"}`}
      />
      {text ?? `${combo.name}: ${combo.when.toLowerCase()}.`}
    </p>
  );
}
