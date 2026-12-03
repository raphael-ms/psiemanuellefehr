// Portuguese formatting helpers for the blog (the theme's defaults are English).

const dateFormatter = new Intl.DateTimeFormat("pt-PT", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Accepts a Date or any string the theme produces ("2025-10-08", "October 08, 2025"). */
export function formatDatePt(date: Date | string): string {
  const parsed = typeof date === "string" ? new Date(date.replace(/-/g, "/")) : date;
  return Number.isNaN(parsed.getTime()) ? String(date) : dateFormatter.format(parsed);
}

/** Converts reading-time's "4 min read" into "4 min de leitura". */
export function readingTimePt(text?: string): string | undefined {
  if (!text) return undefined;
  const minutes = text.match(/\d+/)?.[0] ?? "1";
  return `${minutes} min de leitura`;
}

/** YYYY-MM-DD in local time (toISOString would shift the day in UTC+ zones). */
export function isoDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date.replace(/-/g, "/")) : date;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
