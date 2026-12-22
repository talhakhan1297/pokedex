import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Hello woRld",
    expected: ["hello", "world"],
  },
  {
    input: "hello world",
    expected: ["hello", "world"],
  },
  {
    input: "hello",
    expected: ["hello"],
  },
  {
    input: "",
    expected: [],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toEqual(expected);
  });
});
