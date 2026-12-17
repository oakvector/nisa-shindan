import assert from "node:assert/strict";
import test from "node:test";
import { parseYen } from "../lib/yenInput.ts";

test("custom monthly amounts accept Japanese digits and preserve the comparison boundaries", () => {
  for (const [text, expected] of [["100",100],["１２，５００",12500],["100,000",100000]]) {
    assert.equal(parseYen(text,100,100000),expected);
  }
  for (const text of ["","99","100001","12,50","1.9","1e3","-500",["1000"]]) {
    assert.equal(parseYen(text,100,100000),null);
  }
});
