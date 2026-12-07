const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function toIstDate(isoString: string): Date | null {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  // Shift UTC timestamp by +5 hours 30 minutes for deterministic IST formatting
  return new Date(date.getTime() + 330 * 60 * 1000);
}

export function formatEditorialDate(isoString: string): string {
  const ist = toIstDate(isoString);
  if (!ist) return "Date unavailable";

  const day = ist.getUTCDate();
  const month = MONTHS[ist.getUTCMonth()];
  const year = ist.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export function formatEditorialDateTime(isoString: string): string {
  const ist = toIstDate(isoString);
  if (!ist) return "Timestamp unavailable";

  const day = ist.getUTCDate();
  const month = MONTHS[ist.getUTCMonth()];
  const year = ist.getUTCFullYear();
  const hours = String(ist.getUTCHours()).padStart(2, "0");
  const minutes = String(ist.getUTCMinutes()).padStart(2, "0");

  return `${day} ${month} ${year}, ${hours}:${minutes} IST`;
}

export function formatEditorialTime(isoString: string): string {
  const ist = toIstDate(isoString);
  if (!ist) return "";

  const hours = String(ist.getUTCHours()).padStart(2, "0");
  const minutes = String(ist.getUTCMinutes()).padStart(2, "0");
  return `${hours}:${minutes} IST`;
}
