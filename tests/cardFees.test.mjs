import test from "node:test";
import assert from "node:assert/strict";
import { dCardFeeForBillingMonth as fee } from "../lib/cardFees.ts";
test("d-card assessment and debit months are distinct", () => {
  for (const month of ["2026-12","2027-01","2028-01"]) assert.deepEqual(fee(month,false,false),[0,0]);
  assert.deepEqual(fee("2028-02",true,false),[0,0]);
  assert.deepEqual(fee("2028-02",false,true),[0,0]);
  assert.deepEqual(fee("2028-02",false,false),[1650,1650]);
  assert.deepEqual(fee("2028-02",false,null),[0,1650]);
  assert.throws(()=>fee("2028-00",false,false),RangeError);
});
