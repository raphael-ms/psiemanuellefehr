// Portuguese formatting helpers for the blog.

const dateFormatter = new Intl.DateTimeFormat("pt-PT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDatePt(date: Date): string {
  return dateFormatter.format(date);
}

/** YYYY-MM-DD (frontmatter dates are parsed as UTC midnight). */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Same rule as the `reading-time` package Gatsby used: 200 words per minute, rounded up. */
export function readingTimePt(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min de leitura`;
}
