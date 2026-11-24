import {
  calculateBouquetPrice,
  calculateFlowersCost,
  countStems,
  roundMoney
} from '../src/js/pricing.js';

const flowers = [
  { id: 'a', price: 2.5 },
  { id: 'b', price: 1.2 }
];

describe('roundMoney', () => {
  test('rounds to two decimals', () => {
    expect(roundMoney(1.234)).toBe(1.23);
    expect(roundMoney(1.239)).toBe(1.24);
  });
});

describe('countStems', () => {
  test('sums all quantities', () => {
    expect(countStems({ a: 2, b: 3 })).toBe(5);
  });

  test('returns 0 for no quantities', () => {
    expect(countStems({})).toBe(0);
  });
});

describe('calculateFlowersCost', () => {
  test('multiplies price by quantity', () => {
    expect(calculateFlowersCost(flowers, { a: 4, b: 1 })).toBe(11.2);
  });

  test('ignores flowers without quantity', () => {
    expect(calculateFlowersCost(flowers, { a: 2 })).toBe(5);
  });
});

describe('calculateBouquetPrice', () => {
  test('adds wrapping and applies the multiplier', () => {
    expect(calculateBouquetPrice(10, 2, 1.25)).toBe(15);
  });

  test('returns 0 when there are no flowers', () => {
    expect(calculateBouquetPrice(0, 6, 1.5)).toBe(0);
  });
});
