import { test, expect } from '@playwright/test';

// Small stand-ins for real checkout logic so the demo needs no browser or external site.
const cartTotal = (prices: number[]) => prices.reduce((sum, p) => sum + p, 0);
const applyDiscount = (total: number, percent: number) => total * (1 - percent / 100);

test('cart total adds line items', () => {
  expect(cartTotal([10, 20, 5])).toBe(35);
});

test('discount code reduces the total', () => {
  expect(applyDiscount(100, 10)).toBe(90);
});

test('empty cart totals zero', () => {
  expect(cartTotal([])).toBe(0);
});

// Quarantined: fails roughly half the time on the same code, like a timing-dependent test.
// The @quarantine tag in the title is what the gate and lane workflows filter on.
test('inventory sync settles before checkout @quarantine', async () => {
  const settleMs = Math.random() * 100;
  await new Promise((resolve) => setTimeout(resolve, settleMs));
  expect(settleMs).toBeLessThan(50);
});
