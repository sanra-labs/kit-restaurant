import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, formatTime, isComboSlot, isIndianMobile, slotsFor } from "./reserve.ts";

const hours = { firstSlot: "08:00", lastSlot: "20:00", slotMinutes: 30 };

test("slots: full day ahead, only later times today, none after the last slot", () => {
  const now = { date: "2026-12-29", minutes: 15 * 60 };
  assert.equal(slotsFor("2026-12-30", now, hours).length, 25);
  assert.equal(slotsFor("2026-12-29", now, hours)[0], "15:30");
  assert.deepEqual(slotsFor("2026-12-29", { ...now, minutes: 20 * 60 }, hours), []);
});

test("dates and times", () => {
  assert.equal(addDays("2026-12-29", 30), "2027-01-28");
  assert.equal(formatTime("08:00"), "8:00 am");
  assert.equal(formatTime("12:30"), "12:30 pm");
  assert.equal(isComboSlot("2026-12-29", "15:00"), true);
  assert.equal(isComboSlot("2026-12-29", "18:00"), false);
  assert.equal(isComboSlot("2027-01-02", "16:00"), false);
});

test("Indian mobile numbers", () => {
  for (const ok of ["98765 43210", "+91 98765 43210", "09876543210"]) assert.ok(isIndianMobile(ok));
  for (const bad of ["12345 67890", "98765", "", "+44 7700 900123"])
    assert.ok(!isIndianMobile(bad));
});
