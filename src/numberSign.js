/**
 * Determines the sign of a number.
 *
 * Returns:
 * - 1 for positive numbers
 * - -1 for negative numbers
 * - 0 for 0 and -0
 * - NaN if input is NaN
 *
 * Handles:
 * - -0
 * - Infinity
 * - -Infinity
 * - NaN
 *
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 *
 * @param {number} num
 * @returns {number}
 */
export const numberSign = (num) => {
  if (Number.isNaN(num)) return NaN;

  if (Object.is(num, -0)) return 0;

  if (num === Infinity) return 1;
  if (num === -Infinity) return -1;

  if (num > 0) return 1;
  if (num < 0) return -1;

  return 0;
};