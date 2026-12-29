import assert from "node:assert/strict";
import { test } from "node:test";
import { comboStatus, indiaTime } from "./combo.ts";

// 28 Dec 2026 is a Monday.
const at = (iso: string) => comboStatus(new Date(`${iso}+05:30`));

test("combo is on from 3 pm up to 6 pm on weekdays", () => {
  assert.equal(at("2026-12-28T14:59:00").text, "The 4 o'clock combo starts at 3 pm today.");
  assert.equal(at("2026-12-28T15:00:00").on, true);
  assert.equal(at("2026-12-28T17:59:59").on, true);
  assert.equal(at("2026-12-28T18:00:00").on, false);
});

test("after 6 pm it points to the next weekday", () => {
  assert.match(at("2026-12-28T18:00:00").text, /back tomorrow at 3 pm/);
  assert.match(at("2027-01-01T18:00:00").text, /back on Monday at 3 pm/);
});

test("weekends", () => {
  assert.match(at("2027-01-02T16:00:00").text, /back on Monday/);
  assert.match(at("2027-01-03T16:00:00").text, /back tomorrow/);
});

test("uses the date in India, not the visitor's", () => {
  assert.equal(indiaTime(new Date("2026-12-28T20:00:00Z")).date, "2026-12-29");
});
