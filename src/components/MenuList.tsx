"use client";

import { useState } from "react";
import {
  allergyNote,
  combo,
  menu,
  photos,
  rupees,
  type Diet,
  type MenuGroup,
  type Photo as PhotoData,
} from "@/content/site";
import { DietMark } from "@/components/ui/DietMark";
import { Photo } from "@/components/ui/Photo";

type Filter = "all" | Diet;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "veg", label: "Veg only" },
  { value: "egg", label: "With egg" },
];

function Group({ group }: { group: MenuGroup }) {
  return (
    <div>
      <h3 className="font-display text-3xl font-bold tracking-tight">{group.title}</h3>
      {group.inCombo && (
        <p className="mt-1 font-semibold text-tomato">
          In the {rupees(combo.price)} combo, {combo.when.toLowerCase()}
        </p>
      )}
      <ul className="mt-4 border-t-2 border-ink">
        {group.items.map((item) => (
          <li key={item.name} className="flex gap-3 border-b border-line py-3 text-lg leading-6">
            <span className="mt-1">
              <DietMark diet={item.diet} />
            </span>
            <span className="grow">
              {item.name}
              {item.note && <span className="block text-base text-muted">{item.note}</span>}
            </span>
            <span className="font-semibold tabular-nums">{rupees(item.price)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({
  groups,
  photo,
  photoFirst = false,
}: {
  groups: MenuGroup[];
  photo: PhotoData;
  photoFirst?: boolean;
}) {
  if (groups.length === 0) return null;
  return (
    <div
      className={`grid gap-10 lg:items-start ${photoFirst ? "lg:grid-cols-[4fr_8fr]" : "lg:grid-cols-[8fr_4fr]"}`}
    >
      <Photo
        photo={photo}
        sizes="(min-width: 1024px) 360px, 100vw"
        className={`aspect-[3/2] w-full rounded-lg lg:aspect-[3/4] ${photoFirst ? "" : "lg:order-last"}`}
      />
      <div className="grid gap-10 md:grid-cols-2">
        {groups.map((group) => (
          <Group key={group.title} group={group} />
        ))}
      </div>
    </div>
  );
}

export function MenuList() {
  const [filter, setFilter] = useState<Filter>("all");
  const groups = menu
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => filter === "all" || item.diet === filter),
    }))
    .filter((group) => group.items.length > 0);
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div role="group" aria-label="Filter the menu" className="flex flex-wrap gap-2">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="min-h-11 rounded-lg border-2 border-ink px-4 font-semibold transition-colors hover:bg-sun-soft aria-pressed:bg-ink aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
        <p className="flex flex-wrap gap-x-6 gap-y-1 text-muted">
          <DietMark diet="veg" showLabel />
          <DietMark diet="egg" showLabel />
        </p>
      </div>
      <p aria-live="polite" className="sr-only">
        {count} items shown
      </p>
      <div className="mt-10 space-y-16">
        <Row
          photoFirst
          photo={photos.coldBrew}
          groups={groups.filter((group) => group.kind === "drinks")}
        />
        <Row photo={photos.bakes} groups={groups.filter((group) => group.kind === "food")} />
      </div>
      <p className="mt-10 text-muted">{allergyNote}</p>
    </>
  );
}
