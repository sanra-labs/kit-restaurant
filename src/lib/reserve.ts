import { isComboTime } from "./combo.ts";

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** "15:30" becomes "3:30 pm". */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "am" : "pm"}`;
}

/** Bookable times for a date. For today, only times that are still ahead. */
export function slotsFor(
  date: string,
  now: { date: string; minutes: number },
  {
    firstSlot,
    lastSlot,
    slotMinutes,
  }: { firstSlot: string; lastSlot: string; slotMinutes: number },
) {
  const slots: string[] = [];
  for (let at = toMinutes(firstSlot); at <= toMinutes(lastSlot); at += slotMinutes) {
    if (date !== now.date || at > now.minutes) slots.push(toTime(at));
  }
  return slots;
}

export function addDays(date: string, days: number) {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString().slice(0, 10);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function isComboSlot(date: string, time: string) {
  if (!date || !time) return false;
  return isComboTime(new Date(`${date}T00:00:00Z`).getUTCDay(), toMinutes(time));
}

/** Accepts spaces, dashes, a leading 0 or +91. */
export function isIndianMobile(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^(?:91(?=\d{10}$)|0(?=\d{10}$))/, "");
  return /^[6-9]\d{9}$/.test(digits);
}
