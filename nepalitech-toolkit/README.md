# NepaliTech Toolkit 🇳🇵

Small, dependency-free TypeScript utilities for developers building apps for Nepal. The goal is to make common Nepal-specific formatting and validation tasks easy to reuse.

> **Project status:** Initial release (v1.0.0). This package is community-oriented and welcomes real-world testing, bug reports, and contributions. Bikram Sambat conversion is intentionally not included yet because accurate conversion needs a maintained calendar dataset.

## Features

- Validate and normalize Nepali mobile numbers in common local and international formats
- Format Nepalese rupee amounts using `Intl.NumberFormat`
- Convert common Nepali digits (०१२३४५६७८९) to ASCII digits and back
- Normalize Nepali text for search by trimming and collapsing whitespace
- Validate a date's basic Gregorian components (not a BS calendar converter)

## Install

```bash
npm install nepalitech-toolkit
```

Until published to npm, install from GitHub:

```bash
npm install github:amrit203/nepalitech-toolkit
```

## Quick start

```ts
import {
  normalizeNepaliMobile,
  isNepaliMobile,
  formatNPR,
  toAsciiDigits,
  toNepaliDigits,
  normalizeNepaliSearchText
} from "nepalitech-toolkit";

normalizeNepaliMobile("9812345678"); // "+9779812345678"
isNepaliMobile("+977 981-234-5678"); // true
formatNPR(1250.5); // "रू 1,250.50" (locale-dependent spacing)
toAsciiDigits("फोन: ९८१२३४५६७८"); // "फोन: 9812345678"
toNepaliDigits("9812345678"); // "९८१२३४५६७८"
normalizeNepaliSearchText("  नेपाल   टेक  "); // "नेपाल टेक"
```

## API

### `normalizeNepaliMobile(input: string): string | null`

Accepts a 10-digit Nepali mobile number beginning with `97` or `98`, optionally prefixed with `+977` or `977`, and with common spaces, dashes, or parentheses. Returns normalized `+977` form or `null`.

### `isNepaliMobile(input: string): boolean`

Returns whether the input is a supported mobile number.

### `formatNPR(amount: number, options?: Intl.NumberFormatOptions): string`

Formats a finite number as Nepalese rupees using `en-NP`. Invalid non-finite values throw `RangeError`.

### `toAsciiDigits(input: string): string`

Converts Nepali digits to ASCII digits without changing other characters.

### `toNepaliDigits(input: string): string`

Converts ASCII digits to Nepali digits without changing other characters.

### `normalizeNepaliSearchText(input: string): string`

Trims text and collapses repeated whitespace. Useful before search or comparison.

## Development

```bash
npm install
npm test
npm run build
```

## Contributing

1. Open an issue describing the bug or feature.
2. Fork the repository and create a focused branch.
3. Add or update tests for behavior changes.
4. Run `npm test` and `npm run build`.
5. Open a pull request with a clear explanation.

Please avoid submitting personal data or real phone numbers in issues and examples.

## Roadmap

- [ ] Add a verified, versioned Bikram Sambat calendar dataset and conversion API
- [ ] Add postal-code and district metadata helpers with a documented data source
- [ ] Add optional framework examples (Express, Next.js)
- [ ] Add localization and edge-case tests from community feedback

## License

MIT. See [LICENSE](LICENSE).
