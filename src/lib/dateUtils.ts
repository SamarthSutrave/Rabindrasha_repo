const MONTH_MAP: Record<string, string> = {
  jan: "01",
  january: "01",
  feb: "02",
  february: "02",
  mar: "03",
  march: "03",
  apr: "04",
  april: "04",
  may: "05",
  jun: "06",
  june: "06",
  jul: "07",
  july: "07",
  aug: "08",
  august: "08",
  sep: "09",
  sept: "09",
  september: "09",
  oct: "10",
  october: "10",
  nov: "11",
  november: "11",
  dec: "12",
  december: "12",
};

/**
 * Formats a date string into MM/YYYY whenever month & year exist,
 * preserving "Present" and ranges cleanly.
 */
export function formatToMMYYYY(input?: string): string {
  if (!input) return "";
  const trimmed = input.trim();
  if (/^\d{2}\/\d{4}$/.test(trimmed)) return trimmed;
  if (/^\d{4}-\d{2}/.test(trimmed)) {
    const [year, month] = trimmed.split("-");
    return `${month.padStart(2, "0")}/${year}`;
  }
  const monthYearMatch = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYearMatch) {
    const m = MONTH_MAP[monthYearMatch[1].toLowerCase()];
    if (m) return `${m}/${monthYearMatch[2]}`;
  }
  return trimmed;
}

/**
 * Extracts a numeric YYYYMM score for descending ("latest first") sorting.
 * "Present" or "Current" receives 999912 so active roles/projects rank highest.
 */
export function getSortableDateWeight(dateStr?: string): number {
  if (!dateStr) return 0;
  const lower = dateStr.toLowerCase();
  if (lower.includes("present") || lower.includes("current") || lower.includes("ongoing")) {
    // Also factor start date if present so multiple active items sort cleanly by most recent start
    const matches = Array.from(dateStr.matchAll(/(\d{2})\/(\d{4})/g));
    if (matches.length > 0) {
      const start = matches[0];
      return 90000000 + parseInt(start[2], 10) * 100 + parseInt(start[1], 10);
    }
    return 99999999;
  }

  // Match MM/YYYY occurrences (prefer end date in ranges for recency)
  const mmYyyyMatches = Array.from(dateStr.matchAll(/(\d{2})\/(\d{4})/g));
  if (mmYyyyMatches.length > 0) {
    const target = mmYyyyMatches[mmYyyyMatches.length - 1];
    return parseInt(target[2], 10) * 100 + parseInt(target[1], 10);
  }

  // Fallback: match YYYY-MM
  const isoMatch = dateStr.match(/(\d{4})-(\d{2})/);
  if (isoMatch) {
    return parseInt(isoMatch[1], 10) * 100 + parseInt(isoMatch[2], 10);
  }

  // Fallback: match 4-digit year
  const yearMatches = Array.from(dateStr.matchAll(/\b(19\d{2}|20\d{2})\b/g));
  if (yearMatches.length > 0) {
    const yr = yearMatches[yearMatches.length - 1][1];
    return parseInt(yr, 10) * 100 + 1;
  }

  return 0;
}

export function extractYear(dateStr?: string): string {
  if (!dateStr) return "";
  if (dateStr.toLowerCase().includes("present")) return "Present";
  const matches = Array.from(dateStr.matchAll(/\b(19\d{2}|20\d{2})\b/g));
  if (matches.length > 0) {
    return matches[matches.length - 1][1];
  }
  return "";
}

export function sortLatestFirst<T>(
  items: T[],
  getDate: (item: T) => string | undefined
): T[] {
  return [...items].sort((a, b) => {
    const wa = getSortableDateWeight(getDate(a));
    const wb = getSortableDateWeight(getDate(b));
    return wb - wa;
  });
}

export function isValidMMYYYY(val: string): boolean {
  return /^(0[1-9]|1[0-2])\/(19|20)\d{2}$/.test(val.trim());
}
