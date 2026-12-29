"use client";

import { useSyncExternalStore } from "react";
import { indiaTime } from "@/lib/combo";

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
};

/** Shows "Now" while the current hour in India is inside the given range. */
export function NowTag({ from, to }: { from: number; to: number }) {
  const isNow = useSyncExternalStore(
    subscribe,
    () => {
      const hour = indiaTime(new Date()).minutes / 60;
      return hour >= from && hour < to;
    },
    () => false,
  );
  if (!isNow) return null;
  return <span className="rounded bg-tomato px-2 py-0.5 text-base font-bold text-white">Now</span>;
}
