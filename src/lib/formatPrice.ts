const RATES: Record<string, number> = {
  INR: 1,
  USD: 0.012,
  GBP: 0.0095,
  AED: 0.044,
  EUR: 0.011,
};

export function formatPrice(
  amountInINR: number,
  currencyCode: string,
  currencySymbol: string
): string {
  const rate = RATES[currencyCode] ?? 1;
  const converted = amountInINR * rate;

  const formatted =
    currencyCode === "INR"
      ? Math.round(converted).toLocaleString("en-IN")
      : converted.toFixed(2);

  return `${currencySymbol}${formatted}`;
}
