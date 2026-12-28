// Combo timing in Indian time, whatever the visitor's own time zone.
// India has no daylight saving, so a fixed offset is safe.
const INDIA_OFFSET_MS = 5.5 * 60 * 60 * 1000;

export const COMBO_START_HOUR = 15;
export const COMBO_END_HOUR = 18;

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Day of the week (0 = Sunday) and minutes since midnight in India. */
export function indiaTime(now: Date) {
  const shifted = new Date(now.getTime() + INDIA_OFFSET_MS);
  return {
    day: shifted.getUTCDay(),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
    /** Today's date in India as YYYY-MM-DD. */
    date: shifted.toISOString().slice(0, 10),
  };
}

export function isComboTime(day: number, minutes: number) {
  const weekday = day >= 1 && day <= 5;
  return weekday && minutes >= COMBO_START_HOUR * 60 && minutes < COMBO_END_HOUR * 60;
}

export type ComboStatus = { on: boolean; text: string };

export function comboStatus(now: Date): ComboStatus {
  const { day, minutes } = indiaTime(now);
  if (isComboTime(day, minutes)) {
    return { on: true, text: "The 4 o'clock combo is on. Until 6 pm today." };
  }
  const weekday = day >= 1 && day <= 5;
  if (weekday && minutes < COMBO_START_HOUR * 60) {
    return { on: false, text: "The 4 o'clock combo starts at 3 pm today." };
  }
  let ahead = 1;
  while ([0, 6].includes((day + ahead) % 7)) ahead += 1;
  const when = ahead === 1 ? "tomorrow" : `on ${DAY_NAMES[(day + ahead) % 7]}`;
  return { on: false, text: `The 4 o'clock combo is back ${when} at 3 pm.` };
}
