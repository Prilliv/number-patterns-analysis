/**
 * Generates FizzBuzz sequence from 1 to n.
 *
 * Rules:
 * - "Fizz" if divisible by 3
 * - "Buzz" if divisible by 5
 * - "FizzBuzz" if divisible by both
 *
 * Edge cases:
 * - Non-integer or n <= 0 → returns empty array
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 *
 * @param {number} n - Positive integer
 * @returns {string[]} FizzBuzz result array
 */
export const fizzBuzz = (n) => {
  if (!Number.isInteger(n) || n <= 0) return [];

  return Array.from({ length: n }, (_, i) => {
    const num = i + 1;

    if (num % 15 === 0) return "FizzBuzz";
    if (num % 3 === 0) return "Fizz";
    if (num % 5 === 0) return "Buzz";

    return String(num);
  });
};