"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { combo, reserve, rupees } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { indiaTime } from "@/lib/combo";
import {
  addDays,
  formatDate,
  formatTime,
  isComboSlot,
  isIndianMobile,
  slotsFor,
} from "@/lib/reserve";

const empty = {
  name: "",
  phone: "",
  date: "",
  time: "",
  guests: 2,
  seating: reserve.seating[0] as string,
  note: "",
};
type Values = typeof empty;
type Field = "name" | "phone" | "date" | "time";
type Errors = Partial<Record<Field, string>>;

const fieldOrder: Field[] = ["name", "phone", "date", "time"];
const control =
  "mt-1.5 block min-h-12 w-full rounded-lg border-2 border-ink/60 bg-white px-3 text-base text-ink aria-invalid:border-tomato";

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
};
const getNow = () => {
  const { date, minutes } = indiaTime(new Date());
  return `${date} ${minutes}`;
};

/** Date and minutes in India, or null in the built HTML. */
function useIndiaNow() {
  const now = useSyncExternalStore(subscribe, getNow, () => null);
  if (now === null) return null;
  const [date, minutes] = now.split(" ");
  return { date, minutes: Number(minutes) };
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 font-semibold text-tomato">
      {message}
    </p>
  );
}

export function ReserveForm() {
  const now = useIndiaNow();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"editing" | "sending" | "done">("editing");
  const form = useRef<HTMLFormElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);

  const lastDate = now ? addDays(now.date, reserve.daysAhead) : undefined;
  const slots = now && values.date ? slotsFor(values.date, now, reserve) : [];

  useEffect(() => {
    if (status === "done") doneHeading.current?.focus();
  }, [status]);

  function update<Key extends keyof Values>(key: Key, value: Values[Key]) {
    setValues((current) => ({
      ...current,
      [key]: value,
      // A time picked for one day may not exist on another.
      ...(key === "date" ? { time: "" } : {}),
    }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(): Errors {
    const found: Errors = {};
    if (!values.name.trim()) found.name = "Please tell us your name.";
    if (!isIndianMobile(values.phone)) found.phone = "Enter a 10-digit Indian mobile number.";
    if (!values.date) found.date = "Please choose a date.";
    else if (now && lastDate && (values.date < now.date || values.date > lastDate)) {
      found.date = `Choose a date in the next ${reserve.daysAhead} days.`;
    } else if (!slots.includes(values.time)) {
      found.time = slots.length ? "Please choose a time." : "Please pick another day.";
    }
    return found;
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const first = fieldOrder.find((field) => found[field]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // Demo only: nothing is sent or stored. TODO on a client site: post to a form service here.
    setTimeout(() => setStatus("done"), 600);
  }

  const invalid = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `reserve-${field}-error` : undefined,
  });

  if (status === "done") {
    return (
      <div className="rounded-lg bg-white p-6 sm:p-8">
        <h3
          ref={doneHeading}
          tabIndex={-1}
          className="font-display text-3xl font-bold tracking-tight outline-none"
        >
          See you soon, {values.name.trim()}.
        </h3>
        <p className="mt-4 text-lg">
          Table for {values.guests}, {formatDate(values.date)} at {formatTime(values.time)}.
          {values.seating !== reserve.seating[0] && ` Seating: ${values.seating.toLowerCase()}.`}
        </p>
        <p className="mt-4 bg-sun-soft p-4 font-semibold">
          This is a demo – no table has been booked and your details were not saved.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(empty);
            setStatus("editing");
          }}
          className={buttonClass("dark", "mt-6")}
        >
          Start again
        </button>
      </div>
    );
  }

  return (
    <form ref={form} noValidate onSubmit={submit} className="rounded-lg bg-white p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="reserve-name" className="font-semibold">
            Name
          </label>
          <input
            id="reserve-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={control}
            {...invalid("name")}
          />
          <FieldError id="reserve-name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="reserve-phone" className="font-semibold">
            Mobile number
          </label>
          <input
            id="reserve-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={control}
            {...invalid("phone")}
          />
          <FieldError id="reserve-phone-error" message={errors.phone} />
        </div>
        <div>
          <label htmlFor="reserve-date" className="font-semibold">
            Date
          </label>
          <input
            id="reserve-date"
            name="date"
            type="date"
            min={now?.date}
            max={lastDate}
            value={values.date}
            onChange={(event) => update("date", event.target.value)}
            className={control}
            {...invalid("date")}
          />
          <FieldError id="reserve-date-error" message={errors.date} />
        </div>
        <div>
          <label htmlFor="reserve-time" className="font-semibold">
            Time
          </label>
          <select
            id="reserve-time"
            name="time"
            value={values.time}
            onChange={(event) => update("time", event.target.value)}
            className={control}
            {...invalid("time")}
          >
            <option value="">{values.date ? "Choose a time" : "Choose a date first"}</option>
            {slots.map((slot) => (
              <option key={slot} value={slot}>
                {formatTime(slot)}
              </option>
            ))}
          </select>
          <FieldError id="reserve-time-error" message={errors.time} />
        </div>
      </div>

      <p aria-live="polite" className="font-semibold">
        {values.date && now && slots.length === 0 && (
          <span className="mt-4 block bg-sun-soft p-3">
            No more tables today – please pick another day.
          </span>
        )}
        {isComboSlot(values.date, values.time) && (
          <span className="mt-4 block bg-sun-soft p-3">
            Good choice – the {rupees(combo.price)} combo is on then.
          </span>
        )}
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div role="group" aria-labelledby="reserve-guests-label">
          <p id="reserve-guests-label" className="font-semibold">
            Guests
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <button
              type="button"
              aria-label="One guest fewer"
              disabled={values.guests <= 1}
              onClick={() => update("guests", values.guests - 1)}
              className="grid size-12 place-items-center rounded-lg border-2 border-ink disabled:opacity-40"
            >
              <Icon name="minus" />
            </button>
            <output aria-live="polite" className="w-12 text-center text-xl font-bold tabular-nums">
              {values.guests}
            </output>
            <button
              type="button"
              aria-label="One guest more"
              disabled={values.guests >= reserve.maxGuests}
              onClick={() => update("guests", values.guests + 1)}
              className="grid size-12 place-items-center rounded-lg border-2 border-ink disabled:opacity-40"
            >
              <Icon name="plus" />
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="reserve-seating" className="font-semibold">
            Where would you like to sit?
          </label>
          <select
            id="reserve-seating"
            name="seating"
            value={values.seating}
            onChange={(event) => update("seating", event.target.value)}
            className={control}
          >
            {reserve.seating.map((seat) => (
              <option key={seat}>{seat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="reserve-note" className="font-semibold">
          Anything we should know? <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="reserve-note"
          name="note"
          rows={2}
          maxLength={200}
          value={values.note}
          onChange={(event) => update("note", event.target.value)}
          className={`${control} py-2.5`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className={buttonClass("dark", "mt-6 w-full disabled:opacity-70")}
      >
        {status === "sending" ? "Sending…" : "Reserve a table"}
      </button>
    </form>
  );
}
