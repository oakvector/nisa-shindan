import assert from "node:assert/strict";
import test from "node:test";
import { exchanges, meetsMinimum, minimumLabel } from "../data/crypto.ts";

test("BTC and yen minimums are both required, including equality", () => {
  const cc = exchanges.find(ex => ex.slug === "coincheck");
  assert.equal(meetsMinimum(499, 100000, cc.book), false);
  assert.equal(meetsMinimum(500, 100000, cc.book), true);
  assert.equal(meetsMinimum(9999, 10000000, cc.book), false);
  assert.equal(meetsMinimum(10000, 10000000, cc.book), true);
  assert.equal(meetsMinimum(499, 10000000, cc.dealer), false);
  assert.equal(meetsMinimum(500, 10000000, cc.dealer), true);
});

test("budget comparison retains eight-decimal order units", () => {
  const sbi = exchanges.find(ex => ex.slug === "sbi-vc");
  const gmo = exchanges.find(ex => ex.slug === "gmo-coin");
  assert.equal(minimumLabel(sbi.book), "0.00000001 BTC");
  assert.equal(meetsMinimum(100, 20000000, gmo.book), false);
  assert.equal(meetsMinimum(200, 20000000, gmo.book), true);
  assert.equal(meetsMinimum(1000, 20000000, gmo.book), true);
});
