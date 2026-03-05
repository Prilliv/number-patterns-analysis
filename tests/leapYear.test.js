import { isLeapYear } from "../src/leapYear.js";

describe("isLeapYear", () => {
  test("typical leap year", () => {
    expect(isLeapYear(2024)).toBe(true);
  });

  test("century not leap year", () => {
    expect(isLeapYear(1900)).toBe(false);
  });

  test("century leap year", () => {
    expect(isLeapYear(2000)).toBe(true);
  });

  test("non-leap year", () => {
    expect(isLeapYear(2023)).toBe(false);
  });

  test("non-integer input", () => {
    expect(isLeapYear(2024.5)).toBe(false);
    expect(isLeapYear("2024")).toBe(false);
  });
});