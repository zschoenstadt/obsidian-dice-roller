import { test, expect } from "vitest";
import { parseLookupRange } from "../../src/utils/lookup";

test("parseLookupRange parses a single positive value", () => {
    expect(parseLookupRange("5")).toEqual([5, undefined]);
});

test("parseLookupRange parses a positive range with a hyphen", () => {
    expect(parseLookupRange("1-4")).toEqual([1, 4]);
});

test("parseLookupRange parses a positive range with 'to'", () => {
    expect(parseLookupRange("5 to 8")).toEqual([5, 8]);
});

test("parseLookupRange parses a single negative value", () => {
    expect(parseLookupRange("-8")).toEqual([-8, undefined]);
});

test("parseLookupRange parses a negative range with 'to'", () => {
    expect(parseLookupRange("-7 to -6")).toEqual([-7, -6]);
});

test("parseLookupRange parses a negative range with hyphens", () => {
    expect(parseLookupRange("-10--5")).toEqual([-10, -5]);
});

test("parseLookupRange parses a range spanning negative to positive", () => {
    expect(parseLookupRange("-1 - 1")).toEqual([-1, 1]);
});

test("parseLookupRange parses zero", () => {
    expect(parseLookupRange("0")).toEqual([0, undefined]);
});

test("parseLookupRange treats a percentile '00' range end as 100", () => {
    expect(parseLookupRange("91-00")).toEqual([91, 100]);
});

test("parseLookupRange treats a percentile '00' range end as 100 with an en dash", () => {
    expect(parseLookupRange("91–00")).toEqual([91, 100]);
});

test("parseLookupRange treats a standalone '00' as 100", () => {
    expect(parseLookupRange("00")).toEqual([100, undefined]);
});

test("parseLookupRange treats a '000' range end as 1000", () => {
    expect(parseLookupRange("901-000")).toEqual([901, 1000]);
});

test("parseLookupRange still parses a normal range ending in 10", () => {
    expect(parseLookupRange("1-10")).toEqual([1, 10]);
});

test("parseLookupRange returns undefined for unparsable text", () => {
    expect(parseLookupRange("N/A")).toBeUndefined();
});

test("parseLookupRange returns undefined for empty text", () => {
    expect(parseLookupRange("")).toBeUndefined();
});
