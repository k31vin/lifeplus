const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function nairobiToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isEventDate(value: string) {
  if (!DATE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function isPastEvent(eventDate: string, today = nairobiToday()) {
  return isEventDate(eventDate) && eventDate < today;
}

export function splitEvents<T extends { eventDate: string }>(rows: T[], today = nairobiToday()) {
  const upcoming = rows.filter((row) => !isPastEvent(row.eventDate, today));
  const past = rows.filter((row) => isPastEvent(row.eventDate, today)).reverse();
  return { upcoming, past, today };
}
