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

test("parseLookupRange returns undefined for unparsable text", () => {
    expect(parseLookupRange("N/A")).toBeUndefined();
});

test("parseLookupRange returns undefined for empty text", () => {
    expect(parseLookupRange("")).toBeUndefined();
});
