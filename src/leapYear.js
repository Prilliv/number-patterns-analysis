/**
 * Checks whether a year is a leap year.
 *
 * Rules:
 * - Divisible by 4 AND
 * - (Not divisible by 100 OR divisible by 400)
 *
 * Edge cases:
 * - Non-integer → false
 * - Negative years allowed (astronomical year numbering)
 *
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 *
 * @param {number} year
 * @returns {boolean}
 */
export const isLeapYear = (year) => {
  if (!Number.isInteger(year)) return false;

  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
};