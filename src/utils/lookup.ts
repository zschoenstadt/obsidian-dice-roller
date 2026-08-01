const LOOKUP_RANGE_REGEX = /(-?\d+)\s*(?:(?:to|-|–|—|~)\s*(-?\d+))?/i;

/** Matches a run of two or more zeroes, e.g. `"00"` or `"000"`. */
const WRAPPING_ZEROES_REGEX = /^0{2,}$/;

/**
 * Converts a captured numeric token into its numeric value.
 *
 * Percentile (and similar) dice tables conventionally use a run of zeroes
 * to represent the "wrapped" top of the range instead of the literal
 * number: e.g. on a d100 table, `"00"` means 100 (as in `"91-00"` for
 * 91-100), and on a d1000 table `"000"` would mean 1000. A single `"0"`
 * is still treated as literal zero, since that convention only applies to
 * multi-digit rolls.
 */
function parseNumericToken(token: string): number {
    if (WRAPPING_ZEROES_REGEX.test(token)) {
        return 10 ** token.length;
    }
    return Number(token);
}

/**
 * Parses the range portion of a lookup table row (the text before the first
 * `|`) into a `[min, max]` tuple. Supports a single value (e.g. `"5"`),
 * positive ranges (e.g. `"1-4"`), negative values/ranges (e.g. `"-8"`,
 * `"-7 to -6"`), which are common with Fudge/Fate dice tables, and
 * percentile-style ranges that end in wrapping zeroes (e.g. `"91-00"`
 * meaning 91-100).
 *
 * Returns `undefined` if no numeric range could be parsed from the input.
 */
export function parseLookupRange(
    range: string
): [min: number, max: number | undefined] | undefined {
    const [, min, max] = range.match(LOOKUP_RANGE_REGEX) ?? [];

    if (!min && !max) return undefined;

    return [parseNumericToken(min), max ? parseNumericToken(max) : undefined];
}
