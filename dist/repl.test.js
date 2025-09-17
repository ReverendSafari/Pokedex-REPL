import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";
describe.each([
    {
        input: "   hello tests    ",
        expected: ["hello", "tests"],
    },
    {
        input: "lush is a snake",
        expected: ["lush", "is", "a", "snake"],
    }
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected ${expected}`, () => {
        const actual = cleanInput(input);
        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            expect(actual[i]).toBe(expected[i]);
        }
    });
});
describe.each([
    {
        input: "   ",
        expected: [],
    },
    {
        input: "",
        expected: [],
    },
    {
        input: undefined,
        expected: [],
    }
])("cleanedInput($input)", ({ input, expected }) => {
    test(`Expected ${expected}`, () => {
        const actual = cleanInput(input);
        expect(actual).toStrictEqual(expected);
    });
});
