export type Conditions = {
  amount: string; card: string; tenure: string; annualSpend: string; monthlySpend: string; fund: string;
};
export const initialConditions: Conditions = { amount: "10000", card: "", tenure: "", annualSpend: "", monthlySpend: "", fund: "" };
export const reviewDate = "2026-12-09";
export const monthlyCap = 100000;
export type Range = [number, number];
export type Projection = { annual: Range; principal: number; rate: string; fee: number; unit: string; condition: string };
const whole = Math.floor;

function optionalAmount(value: string) {
  if (value.trim() === "") return null;
  return Number(value);
}
function tieredPoints(amount: number) {
  const first = Math.min(amount, 50000);
  const second = Math.min(Math.max(0, amount - 50000), 20000);
  const third = Math.max(0, amount - 70000);
  return whole(first / 100) + whole(first / 1000) + 6 * whole(second / 1000) + 2 * whole(third / 1000);
}

export const pointUnits: Readonly<Record<string, string>> = {
  "smbc-nl": "Vポイント",
  "rakuten": "楽天ポイント",
  "jcb-s": "J-POINT",
  "jcb-w": "J-POINT",
  "mufg": "グローバルポイント",
  "au-pay": "Pontaポイント",
  "d-card": "dポイント",
  "d-gold-u": "dポイント",
  "monex": "マネックスポイント",
};

export function project(card: string, minimum: number, input: Conditions): Projection | null {
  const m = Number(input.amount);
  const prev = optionalAmount(input.annualSpend);
  const spend = optionalAmount(input.monthlySpend);
  if (!Number.isSafeInteger(m) || m < minimum || m > monthlyCap ||
      [prev, spend].some(n => n !== null && (!Number.isSafeInteger(n) || n < 0))) return null;
  function quote(low: number, high: number, rate: string, condition: string, fee = 0): Projection {
    return { annual: [low * 12, high * 12], principal: m * 12, rate, fee, unit: pointUnits[card], condition };
  }
  switch (card) {
    case "smbc-nl": {
      const qualified = input.tenure === "first" || (input.tenure === "later" && prev !== null && prev >= 100000);
      const failed = input.tenure === "rejoin" || (input.tenure === "later" && prev !== null && prev < 100000);
      const p = Math.ceil(m / 200);
      return quote(qualified ? p : 0, failed ? 0 : p, qualified ? "0.5%" : failed ? "0%" : "0〜0.5%", "初めて保有するカードの初年度は0.5%。同一カードを過去に保有した場合の再入会初年度は0%。2年目以降は前年の対象利用10万円未満で0%。積立額は対象外。月ごとに端数切り上げ。");
    }
    case "rakuten": {
      const low = input.fund === "high" ? 100 : 200;
      const high = input.fund === "low" ? 200 : 100;
      return quote(whole(m / low), Math.ceil(m / high), low === high ? (low === 100 ? "1%" : "0.5%") : "0.5〜1%", "通常カードで代行手数料が年0.4%（税込）未満なら0.5%、以上なら1%。投信1本での試算。端数の付与が確定しない場合は幅を表示。");
    }
    case "jcb-w":
    case "jcb-s": {
      const p = whole(m / 200);
      return quote(spend !== null && spend >= 50000 ? p : 0, spend === null || spend >= 50000 ? p : 0,
        spend === null ? "0〜0.5%" : spend >= 50000 ? "0.5%" : "0%", "積立以外の対象利用が毎月5万円以上なら積立200円に1ポイント。5万円未満の月は0ポイント。");
    }
    case "mufg":
      return quote(whole(m / 1000), whole(m / 1000), "1,000円ごとに1 pt", "一般カードの通常還元。1,000円未満は対象外。交換先で価値が違うため、円換算しません。");
    case "au-pay":
      return quote(whole(m / 200), whole(m / 200), "0.5%", "通常カードは200円につき1ポイント。通信プラン等の追加特典は含みません。");
    case "d-gold-u": {
      const p = whole(m / 100) + whole(m / 1000);
      return quote(p, p, "1.1%", "NISA口座の通常分。年会費3,300円。年齢・利用額等による翌年の減算は反映していません。", 3300);
    }
    case "d-card": {
      const p = tieredPoints(m);
      return quote(p, p, "区分別 1.1%／0.6%／0.2%", "5万円まで・次の2万円・7万円超の部分に別々の率を適用。2027年1月から条件付き年会費制。対象利用なしの場合の請求は2028年2月以降。");
    }
    case "monex": {
      const p = tieredPoints(m);
      const factor = (n: number) => n < 10000 ? 0 : n < 50000 ? 0.5 : 1;
      const lo = spend === null ? 0 : factor(spend);
      const hi = spend === null ? 1 : factor(spend);
      // Half-point accrual components are calculated separately; bound any unconfirmed fractional rounding.
      const halfBase = Math.min(m, 50000);
      const halfMin = whole(whole(halfBase / 1000) / 2) + whole(whole(halfBase / 100) / 2) +
        3 * whole(Math.min(Math.max(m - 50000, 0), 20000) / 1000) + whole(Math.max(m - 70000, 0) / 1000);
      const halfMax = halfMin + whole(halfBase / 1000) % 2 + whole(halfBase / 100) % 2;
      return quote(lo === 0.5 ? halfMin : lo * p, hi === 0.5 ? halfMax : hi * p,
        spend === null ? "区分別 0〜1.1%" : hi === 0 ? "0%" : hi === 1 ? "区分別 1.1%／0.6%／0.2%" : "区分別 0.55%／0.3%／0.1%",
        "2026年10月買付分から。対象ショッピング月1万円未満は0、5万円未満は基本付与の半分。積立は区分別に計算し、端数の扱いが確定しない分は幅を表示。");
    }
    default: return null;
  }
}
export function formatRange([low, high]: Range) {
  return low === high ? low.toLocaleString("ja-JP") : low.toLocaleString("ja-JP") + "〜" + high.toLocaleString("ja-JP");
}
export function feeBreakEven(p: Projection) {
  if (!p.fee) return "確認日時点の通常年会費は0円";
  if (!p.annual[0]) return "付与が0なら積立ポイントでは年会費を補えません";
  return "年会費を補う目安は1ポイントあたり" + (Math.ceil(100 * p.fee / p.annual[0]) / 100) + "円以上";
}
