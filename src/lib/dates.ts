/** Runtime "today" helpers so fixtures stay relative to the demo open date. */

export function startOfToday(): Date {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  return d;
}

export function daysAgoDate(daysAgo: number, hour = 12, minute = 0): Date {
  const d = startOfToday();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d;
}

export function daysAgoIso(daysAgo: number, hour = 12, minute = 0): string {
  return daysAgoDate(daysAgo, hour, minute).toISOString();
}

export function daysAgoDateOnly(daysAgo: number): string {
  return daysAgoIso(daysAgo).slice(0, 10);
}

export function formatDateShort(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function titleCaseLabel(value: string): string {
  return value
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}
