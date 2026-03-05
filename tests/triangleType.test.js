import { triangleType } from "../src/triangleType.js";

describe("triangleType", () => {
  test("equilateral", () => {
    expect(triangleType(3, 3, 3)).toBe("equilateral");
  });

  test("isosceles", () => {
    expect(triangleType(3, 3, 4)).toBe("isosceles");
  });

  test("scalene", () => {
    expect(triangleType(3, 4, 5)).toBe("scalene");
  });

  test("invalid - triangle inequality", () => {
    expect(triangleType(1, 2, 3)).toBe("invalid");
  });

  test("invalid - negative or zero sides", () => {
    expect(triangleType(-1, 2, 2)).toBe("invalid");
    expect(triangleType(0, 2, 2)).toBe("invalid");
  });

  test("invalid - non-number", () => {
    expect(triangleType("3", 4, 5)).toBe("invalid");
    expect(triangleType(NaN, 4, 5)).toBe("invalid");
  });
});