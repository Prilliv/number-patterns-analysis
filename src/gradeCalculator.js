/**
 * Calculates letter grade with + / - modifiers.
 *
 * Scale:
 * 90-100 → A
 * 80-89  → B
 * 70-79  → C
 * 60-69  → D
 * <60    → F
 *
 * Modifier Rules:
 * - Top 3 points → "+"
 * - Bottom 3 points → "-"
 * - No modifier for F
 *
 * Edge cases:
 * - Non-number or outside 0-100 → "Invalid score"
 *
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 *
 * @param {number} score
 * @returns {string}
 */
export const calculateGrade = (score) => {
  if (typeof score !== "number" || !Number.isFinite(score)) {
    return "Invalid score";
  }

  if (score < 0 || score > 100) {
    return "Invalid score";
  }

  const ranges = [
    { min: 90, max: 100, letter: "A" },
    { min: 80, max: 89, letter: "B" },
    { min: 70, max: 79, letter: "C" },
    { min: 60, max: 69, letter: "D" },
    { min: 0, max: 59, letter: "F" },
  ];

  const range = ranges.find(({ min, max }) => score >= min && score <= max);

  if (!range) return "Invalid score";
  if (range.letter === "F") return "F";

  if (score >= range.max - 2) return `${range.letter}+`;
  if (score <= range.min + 2) return `${range.letter}-`;

  return range.letter;
};