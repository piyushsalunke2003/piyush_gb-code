export type Currency = {
  code: string;
  symbol: string;
  flag: string;
  name: string;
};

export const currencies: Currency[] = [
  { code: "INR", symbol: "₹", flag: "🇮🇳", name: "Indian Rupee" },
  { code: "USD", symbol: "$", flag: "🇺🇸", name: "US Dollar" },
  { code: "GBP", symbol: "£", flag: "🇬🇧", name: "British Pound" },
  { code: "AED", symbol: "د.إ", flag: "🇦🇪", name: "UAE Dirham" },
  { code: "EUR", symbol: "€", flag: "🇪🇺", name: "Euro" },
];

export const defaultCurrency = currencies[0];
