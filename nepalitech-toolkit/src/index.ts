const NEPALI_DIGITS = "०१२३४५६७८९";
const ASCII_DIGITS = "0123456789";

/**
 * Convert Nepali numerals (०-९) to ASCII digits (0-9).
 * Other characters are preserved.
 */
export function toAsciiDigits(input: string): string {
  return [...input].map((char) => {
    const index = NEPALI_DIGITS.indexOf(char);
    return index === -1 ? char : ASCII_DIGITS[index];
  }).join("");
}

/**
 * Convert ASCII digits (0-9) to Nepali numerals (०-९).
 * Other characters are preserved.
 */
export function toNepaliDigits(input: string): string {
  return [...input].map((char) => {
    const index = ASCII_DIGITS.indexOf(char);
    return index === -1 ? char : NEPALI_DIGITS[index];
  }).join("");
}

/**
 * Normalize a Nepali mobile number to +977XXXXXXXXXX.
 * Supports 10-digit 97/98 numbers, 977 prefix, and +977 prefix.
 * Returns null when the number does not match the supported format.
 */
export function normalizeNepaliMobile(input: string): string | null {
  if (typeof input !== "string") return null;

  const compact = input.trim().replace(/[\s()-]/g, "");
  let national = compact;

  if (national.startsWith("+977")) national = national.slice(4);
  else if (national.startsWith("977")) national = national.slice(3);

  if (!/^(97|98)\d{8}$/.test(national)) return null;
  return `+977${national}`;
}

/** Return true if input is a supported Nepali mobile number. */
export function isNepaliMobile(input: string): boolean {
  return normalizeNepaliMobile(input) !== null;
}

/**
 * Format a finite amount as Nepalese rupees.
 * Uses the runtime's Intl data; exact spacing may vary by environment.
 */
export function formatNPR(
  amount: number,
  options: Intl.NumberFormatOptions = {}
): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError("amount must be a finite number");
  }

  return new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    ...options
  }).format(amount);
}

/** Trim text and collapse consecutive whitespace for Nepali/English search. */
export function normalizeNepaliSearchText(input: string): string {
  return input.trim().replace(/\s+/g, " ");
}

/** Check that a Gregorian date's month/day components are in valid ranges. */
export function isValidGregorianDate(year: number, month: number, day: number): boolean {
  if (![year, month, day].every(Number.isInteger)) return false;
  if (year < 1 || month < 1 || month > 12 || day < 1) return false;

  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return day <= daysInMonth;
}
