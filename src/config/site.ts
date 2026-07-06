export const siteConfig = {
  name: "GlobalBaniya",
  tagline: "Shop, Order, Book & Pay",
  description:
    "India's super app — shop products, order food, book services, and pay — all in one place.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  api: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
  supportEmail: "support@globalbaniya.in",
  supportPhone: "1800-123-4567",
  address: "Pune, Maharashtra, India",
} as const;

export type OperatingCity = {
  id: string;
  name: string;
};

export const OPERATING_CITIES: OperatingCity[] = [
  { id: "pune", name: "Pune" },
  { id: "mumbai", name: "Mumbai" },
  { id: "delhi", name: "Delhi" },
  { id: "bangalore", name: "Bangalore" },
];
