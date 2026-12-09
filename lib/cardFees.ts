// Conditions published by the issuer. Months are written as ISO calendar months.
export const dCardFeeChange = {
  appliesFrom: "2027-01", previousTermsThrough: "2026-12",
  assessmentFrom: "2027-01", assessmentPeriod: "前年度の対象利用",
  firstPossibleDebit: "2028-02", feeWithoutUse: 1650,
  checked: "2026-12-10", source: "https://dcard.docomo.ne.jp/std/info/correction20260901.html",
} as const;

export function dCardFeeForBillingMonth(month: string, firstYear: boolean, eligibleUse: boolean | null): [number, number] {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new RangeError("請求月をYYYY-MMで指定してください");
  if (firstYear || month < dCardFeeChange.firstPossibleDebit || eligibleUse) return [0, 0];
  const fee = dCardFeeChange.feeWithoutUse;
  return eligibleUse === null ? [0, fee] : [fee, fee];
}
