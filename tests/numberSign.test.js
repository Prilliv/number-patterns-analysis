import { numberSign } from "../src/numberSign.js";

describe("numberSign", () => {
  test("positive number", () => {
    expect(numberSign(10)).toBe(1);
  });

  test("negative number", () => {
    expect(numberSign(-10)).toBe(-1);
  });

  test("zero and -0", () => {
    expect(numberSign(0)).toBe(0);
    expect(numberSign(-0)).toBe(0);
  });

  test("Infinity cases", () => {
    expect(numberSign(Infinity)).toBe(1);
    expect(numberSign(-Infinity)).toBe(-1);
  });

  test("NaN returns NaN", () => {
    expect(Number.isNaN(numberSign(NaN))).toBe(true);
  });
});