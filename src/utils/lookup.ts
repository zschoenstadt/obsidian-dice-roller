const LOOKUP_RANGE_REGEX = /(-?\d+)\s*(?:(?:to|-|–|—|~)\s*(-?\d+))?/i;

/**
 * Parses the range portion of a lookup table row (the text before the first
 * `|`) into a `[min, max]` tuple. Supports a single value (e.g. `"5"`),
 * positive ranges (e.g. `"1-4"`), and negative values/ranges (e.g. `"-8"`,
 * `"-7 to -6"`), which are common with Fudge/Fate dice tables.
 *
 * Returns `undefined` if no numeric range could be parsed from the input.
 */
export function parseLookupRange(
    range: string
): [min: number, max: number | undefined] | undefined {
    const [, min, max] = range.match(LOOKUP_RANGE_REGEX) ?? [];

    if (!min && !max) return undefined;

    return [Number(min), max ? Number(max) : undefined];
}
