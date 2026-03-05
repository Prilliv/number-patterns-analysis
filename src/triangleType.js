/**
 * Classifies a triangle by its sides.
 *
 * Returns:
 * - "equilateral"
 * - "isosceles"
 * - "scalene"
 * - "invalid"
 *
 * Validation:
 * - All sides must be positive numbers
 * - Must satisfy triangle inequality
 *
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 *
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @returns {"equilateral" | "isosceles" | "scalene" | "invalid"}
 */
export const triangleType = (a, b, c) => {
  const sides = [a, b, c];

  if (
    sides.some(
      (side) => typeof side !== "number" || !Number.isFinite(side) || side <= 0
    )
  ) {
    return "invalid";
  }

  const [x, y, z] = sides.sort((m, n) => m - n);

  if (x + y <= z) return "invalid";

  if (x === z) return "equilateral";
  if (x === y || y === z) return "isosceles";

  return "scalene";
};