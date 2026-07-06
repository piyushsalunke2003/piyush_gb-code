import { create } from "zustand";
import { type Currency, defaultCurrency } from "@/config/currencies";

interface CurrencyState {
  selectedCurrency: Currency;
  setCurrency: (currency: Currency) => void;
}

export const useCurrencyStore = create<CurrencyState>((set) => ({
  selectedCurrency: defaultCurrency,
  setCurrency: (currency) => set({ selectedCurrency: currency }),
}));
