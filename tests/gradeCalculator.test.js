import { calculateGrade } from "../src/gradeCalculator.js";

describe("calculateGrade", () => {
  test("A range", () => {
    expect(calculateGrade(100)).toBe("A+");
    expect(calculateGrade(95)).toBe("A");
    expect(calculateGrade(90)).toBe("A-");
  });

  test("B range", () => {
    expect(calculateGrade(89)).toBe("B+");
    expect(calculateGrade(85)).toBe("B");
    expect(calculateGrade(80)).toBe("B-");
  });

  test("C range", () => {
    expect(calculateGrade(79)).toBe("C+");
    expect(calculateGrade(75)).toBe("C");
    expect(calculateGrade(70)).toBe("C-");
  });

  test("D range", () => {
    expect(calculateGrade(69)).toBe("D+");
    expect(calculateGrade(65)).toBe("D");
    expect(calculateGrade(60)).toBe("D-");
  });

  test("F range", () => {
    expect(calculateGrade(59)).toBe("F");
    expect(calculateGrade(0)).toBe("F");
  });

  test("invalid inputs", () => {
    expect(calculateGrade(-5)).toBe("Invalid score");
    expect(calculateGrade(150)).toBe("Invalid score");
    expect(calculateGrade("90")).toBe("Invalid score");
    expect(calculateGrade(NaN)).toBe("Invalid score");
  });
});