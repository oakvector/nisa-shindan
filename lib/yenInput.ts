/** Read whole yen, including Japanese full-width digits and grouped amounts. */
export function parseYen(value: unknown, minimum = 1, maximum = Number.MAX_SAFE_INTEGER): number | null {
  if (typeof value !== "string") return null;
  const normalized = value.normalize("NFKC").trim();
  if (!/^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(normalized)) return null;
  const yen = Number(normalized.replaceAll(",", ""));
  return Number.isSafeInteger(yen) && yen >= minimum && yen <= maximum ? yen : null;
}
