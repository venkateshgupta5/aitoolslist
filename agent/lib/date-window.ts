/**
 * Deterministic weekly edition window. One edition per week, Monday → Sunday:
 *   • Period runs Monday 00:00 → Sunday 23:59:59 (UTC).
 *   • Period key is the ISO week, e.g. "2026-W49".
 * The cron fires every Monday 00:00 UTC (see vercel.json).
 */
export interface PeriodWindow {
  periodKey: string; // ISO week, e.g. "2026-W49"
  periodStart: string; // YYYY-MM-DD (Monday)
  periodEnd: string; // YYYY-MM-DD (Sunday)
  startUnix: number;
  endUnix: number;
  label: string; // e.g. "Nov 30 – Dec 6, 2026"
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** ISO 8601 week-year and week number for a UTC date. */
function isoWeek(d: Date): { year: number; week: number } {
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = (date.getUTCDay() + 6) % 7; // Mon=0 … Sun=6
  date.setUTCDate(date.getUTCDate() - dayNum + 3); // Thursday of this ISO week
  const isoYear = date.getUTCFullYear();
  const firstThursday = new Date(Date.UTC(isoYear, 0, 4));
  const firstDayNum = (firstThursday.getUTCDay() + 6) % 7;
  firstThursday.setUTCDate(firstThursday.getUTCDate() - firstDayNum + 3);
  const week = 1 + Math.round((date.getTime() - firstThursday.getTime()) / (7 * 24 * 3600 * 1000));
  return { year: isoYear, week };
}

function fmt(d: Date): string {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** Human label spanning Monday → Sunday, collapsing shared month/year. */
function rangeLabel(start: Date, end: Date): string {
  const sMon = MONTHS[start.getUTCMonth()];
  const eMon = MONTHS[end.getUTCMonth()];
  const sYear = start.getUTCFullYear();
  const eYear = end.getUTCFullYear();
  const sDay = start.getUTCDate();
  const eDay = end.getUTCDate();
  if (sYear !== eYear) {
    return `${sMon} ${sDay}, ${sYear} – ${eMon} ${eDay}, ${eYear}`;
  }
  if (sMon === eMon) {
    return `${sMon} ${sDay}–${eDay}, ${sYear}`;
  }
  return `${sMon} ${sDay} – ${eMon} ${eDay}, ${sYear}`;
}

export function periodWindow(ref: Date = new Date()): PeriodWindow {
  // Monday of the reference week (UTC).
  const dayNum = (ref.getUTCDay() + 6) % 7; // Mon=0 … Sun=6
  const monday = new Date(Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), ref.getUTCDate() - dayNum, 0, 0, 0, 0));
  const sunday = new Date(Date.UTC(monday.getUTCFullYear(), monday.getUTCMonth(), monday.getUTCDate() + 6, 23, 59, 59, 999));

  const { year: isoYear, week } = isoWeek(monday);

  return {
    periodKey: `${isoYear}-W${pad(week)}`,
    periodStart: fmt(monday),
    periodEnd: fmt(sunday),
    startUnix: Math.floor(monday.getTime() / 1000),
    endUnix: Math.floor(sunday.getTime() / 1000),
    label: rangeLabel(monday, sunday),
  };
}

/** Build a window from an explicit period-start date (any day in the week). */
export function periodWindowFromStart(startDate: string): PeriodWindow {
  return periodWindow(new Date(`${startDate}T12:00:00Z`));
}
