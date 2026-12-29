export const count = new Intl.NumberFormat("en-GB");

export const money = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

/** Exact totals of very large results are slow, and nobody needs them. */
export function approximateCount(total: number) {
  return total > 10_000 ? "10,000+" : count.format(total);
}
