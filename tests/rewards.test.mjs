import assert from "node:assert/strict";
import test from "node:test";
import { initialConditions, project, feeBreakEven } from "../lib/rewards.ts";
const calc = (card, input = {}, min = 100) => project(card, min, { ...initialConditions, ...input });
test("amount bounds, unknown cards and invalid shopping input", () => {
  for (const amount of ["", "99", "1.5", "100001"]) assert.equal(calc("au-pay",{amount}), null);
  assert.equal(calc("d-card",{amount:"999"},1000), null);
  assert.equal(calc("d-card",{amount:"1000"},1000).principal,12000);
  assert.equal(calc("au-pay",{amount:"100000"}).principal,1200000);
  assert.equal(calc("other"),null);
  assert.equal(calc("jcb-w",{monthlySpend:"-1"}),null);
});
test("SBI applies monthly ceiling; threshold, first year, and unknowns", () => {
  assert.deepEqual(calc("smbc-nl",{amount:"100",tenure:"first"}).annual,[12,12]);
  assert.deepEqual(calc("smbc-nl",{tenure:"later",annualSpend:"99999"}).annual,[0,0]);
  assert.deepEqual(calc("smbc-nl",{tenure:"later",annualSpend:"100000"}).annual,[600,600]);
  assert.deepEqual(calc("smbc-nl").annual,[0,600]);
});
test("fund and card-dependent accrual units", () => {
  assert.deepEqual(calc("rakuten").annual,[600,1200]);
  assert.deepEqual(calc("rakuten",{fund:"high"}).annual,[1200,1200]);
  assert.deepEqual(calc("mufg",{amount:"999"}).annual,[0,0]);
  assert.deepEqual(calc("mufg",{amount:"1000"}).annual,[12,12]);
  assert.deepEqual(calc("au-pay",{amount:"199"}).annual,[0,0]);
  for(const id of ["jcb-s","jcb-w"]) {
    assert.deepEqual(calc(id,{monthlySpend:"49999"}).annual,[0,0]);
    assert.deepEqual(calc(id,{monthlySpend:"50000"}).annual,[600,600]);
  }
});
test("tiered rewards and fee-paying GOLD U on NISA", () => {
  for(const [amount,month] of [[49999,548],[50000,550],[50999,550],[51000,556],[70000,670],[71000,672],[100000,730]])
    assert.deepEqual(calc("d-card",{amount:String(amount)}).annual,[month*12,month*12]);
  const gold=calc("d-gold-u",{amount:"100000"});
  assert.deepEqual(gold.annual,[13200,13200]);
  assert.equal(gold.fee,3300);
  assert.match(feeBreakEven(gold),/0.25円/);
});
test("Monex spending bands, including half point bounds", () => {
  for(const [spend,monthly] of [[9999,0],[10000,55],[49999,55],[50000,110]])
    assert.deepEqual(calc("monex",{monthlySpend:String(spend)}).annual,[monthly*12,monthly*12]);
  assert.deepEqual(calc("monex",{amount:"1100",monthlySpend:"10000"}).annual,[60,84]);
});

test("SBI re-entry and unknown tenure retain the zero-point possibility", () => {
  assert.deepEqual(calc("smbc-nl",{tenure:"rejoin",annualSpend:"100000"}).annual,[0,0]);
  assert.deepEqual(calc("smbc-nl",{tenure:"",annualSpend:"100000"}).annual,[0,600]);
  assert.deepEqual(calc("jcb-s",{monthlySpend:"0"}).annual,[0,0]);
  assert.deepEqual(calc("jcb-s",{monthlySpend:""}).annual,[0,600]);
});
