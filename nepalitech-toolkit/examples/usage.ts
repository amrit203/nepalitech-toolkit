import {
  formatNPR,
  normalizeNepaliMobile,
  toAsciiDigits,
  toNepaliDigits
} from "../src/index.js";

console.log(normalizeNepaliMobile("९८१२३४५६७८")); // null until converted
console.log(normalizeNepaliMobile(toAsciiDigits("९८१२३४५६७८"))); // +9779812345678
console.log(formatNPR(1500));
console.log(toNepaliDigits("2026"));
