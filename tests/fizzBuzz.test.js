import { fizzBuzz } from "../src/fizzBuzz.js";

describe("fizzBuzz", () => {
  test("n = 15 returns correct sequence", () => {
    const result = fizzBuzz(15);
    expect(result[2]).toBe("Fizz");
    expect(result[4]).toBe("Buzz");
    expect(result[14]).toBe("FizzBuzz");
  });

  test("n = 1", () => {
    expect(fizzBuzz(1)).toEqual(["1"]);
  });

  test("n <= 0 returns empty array", () => {
    expect(fizzBuzz(0)).toEqual([]);
    expect(fizzBuzz(-5)).toEqual([]);
  });

  test("non-integer input", () => {
    expect(fizzBuzz(3.5)).toEqual([]);
    expect(fizzBuzz("10")).toEqual([]);
  });
});