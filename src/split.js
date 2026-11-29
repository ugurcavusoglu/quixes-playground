// Splits a bill between people, in whole cents, so the shares always add up to the total.

/**
 * @param {number} totalCents the bill in cents, a non-negative integer
 * @param {number} people how many people share it, a positive integer
 * @returns {number[]} each person's share in cents; the first shares carry the leftover cents
 */
export function splitEvenly(totalCents, people) {
  if (!Number.isInteger(totalCents) || totalCents < 0) throw new RangeError('totalCents must be a non-negative integer');
  if (!Number.isInteger(people) || people < 1) throw new RangeError('people must be a positive integer');
  const base = Math.floor(totalCents / people);
  const left = totalCents - base * people;
  return Array.from({ length: people }, (_, i) => base + (i < left ? 1 : 0));
}
