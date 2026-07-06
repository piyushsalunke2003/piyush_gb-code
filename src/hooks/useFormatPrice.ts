import { useCallback } from "react";
import { useCurrencyStore } from "@/stores/useCurrencyStore";
import { formatPrice } from "@/lib/formatPrice";

export function useFormatPrice() {
  const { selectedCurrency } = useCurrencyStore();

  return useCallback(
    (amountInINR: number) =>
      formatPrice(amountInINR, selectedCurrency.code, selectedCurrency.symbol),
    [selectedCurrency]
  );
}
