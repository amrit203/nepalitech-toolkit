import { describe, expect, it } from "vitest";
import {
  formatNPR,
  isNepaliMobile,
  isValidGregorianDate,
  normalizeNepaliMobile,
  normalizeNepaliSearchText,
  toAsciiDigits,
  toNepaliDigits
} from "./index.js";

describe("Nepali digit conversion", () => {
  it("converts Nepali digits to ASCII", () => {
    expect(toAsciiDigits("फोन ९८१२३४५६७८")).toBe("फोन 9812345678");
  });

  it("converts ASCII digits to Nepali", () => {
    expect(toNepaliDigits("Call 9812345678")).toBe("Call ९८१२३४५६७८");
  });

  it("preserves non-digit characters", () => {
    expect(toAsciiDigits("नेपाल!")).toBe("नेपाल!");
  });
});

describe("Nepali mobile validation", () => {
  it("normalizes local numbers", () => {
    expect(normalizeNepaliMobile("9812345678")).toBe("+9779812345678");
  });

  it("supports international prefix and separators", () => {
    expect(normalizeNepaliMobile("+977 981-234-5678")).toBe("+9779812345678");
  });

  it("rejects invalid numbers", () => {
    expect(normalizeNepaliMobile("1234567890")).toBeNull();
    expect(isNepaliMobile("980123")).toBe(false);
  });
});

describe("formatting and text helpers", () => {
  it("formats NPR currency", () => {
    expect(formatNPR(100)).toContain("100");
  });

  it("normalizes whitespace", () => {
    expect(normalizeNepaliSearchText("  नेपाल   टेक  ")).toBe("नेपाल टेक");
  });

  it("checks Gregorian date ranges including leap years", () => {
    expect(isValidGregorianDate(2024, 2, 29)).toBe(true);
    expect(isValidGregorianDate(2023, 2, 29)).toBe(false);
    expect(isValidGregorianDate(2026, 13, 1)).toBe(false);
  });
});
