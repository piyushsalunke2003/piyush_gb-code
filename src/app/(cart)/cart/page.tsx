"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Zap,
  UtensilsCrossed,
  Wrench,
  ArrowRight,
  Clock,
  ShoppingCart,
  Calendar,
} from "lucide-react";

type CartVertical = {
  name: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  accentBg: string;
  accentText: string;
  borderColor: string;
  buttonBg: string;
  href: string;
  ctaLabel: string;
  items: { name: string; qty: number; price: number }[];
  badge?: { icon: React.ElementType; label: string; color: string };
};

const verticals: CartVertical[] = [
  {
    name: "Bazaar",
    icon: ShoppingBag,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    accentBg: "bg-blue-50",
    accentText: "text-blue-700",
    borderColor: "border-blue-100 hover:border-blue-300",
    buttonBg: "bg-blue-600 hover:bg-blue-700",
    href: "/bazaar/cart",
    ctaLabel: "Go to Cart",
    items: [
      { name: 'boAt Rockerz 450 Bluetooth Headphones', qty: 1, price: 1299 },
      { name: 'Cello Butter Flow Ball Pen (Pack of 10)', qty: 2, price: 110 },
      { name: 'The Psychology of Money — Morgan Housel', qty: 1, price: 299 },
    ],
  },
  {
    name: "Instant",
    icon: Zap,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
    accentBg: "bg-amber-50",
    accentText: "text-amber-700",
    borderColor: "border-amber-100 hover:border-amber-300",
    buttonBg: "bg-amber-500 hover:bg-amber-600",
    href: "/instant/cart",
    ctaLabel: "Go to Cart",
    badge: { icon: Clock, label: "10 min delivery", color: "text-green-700 bg-green-50" },
    items: [
      { name: "Amul Taaza Milk 500ml", qty: 2, price: 54 },
      { name: "Britannia Bread — White", qty: 1, price: 45 },
      { name: "Bananas (6 pcs)", qty: 1, price: 40 },
      { name: "Maggi Noodles (Pack of 4)", qty: 1, price: 56 },
      { name: "Lays Classic Salted 52g", qty: 2, price: 40 },
    ],
  },
  {
    name: "Food",
    icon: UtensilsCrossed,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    accentBg: "bg-orange-50",
    accentText: "text-orange-700",
    borderColor: "border-orange-100 hover:border-orange-300",
    buttonBg: "bg-orange-500 hover:bg-orange-600",
    href: "/food/cart",
    ctaLabel: "Go to Cart",
    items: [],
  },
  {
    name: "Services",
    icon: Wrench,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    accentBg: "bg-purple-50",
    accentText: "text-purple-700",
    borderColor: "border-purple-100 hover:border-purple-300",
    buttonBg: "bg-purple-600 hover:bg-purple-700",
    href: "/services/book",
    ctaLabel: "View Booking",
    badge: { icon: Calendar, label: "Jun 26, 10:00 AM", color: "text-purple-700 bg-purple-50" },
    items: [
      { name: "AC Repair — Split AC Gas Refill", qty: 1, price: 499 },
    ],
  },
];

export default function CartHubPage() {
  const totalItems = verticals.reduce((sum, v) => sum + v.items.length, 0);
  const totalValue = verticals.reduce(
    (sum, v) => sum + v.items.reduce((s, i) => s + i.price * i.qty, 0),
    0
  );

  return (
    <div className="max-w-[900px] mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="flex items-center gap-3 mb-2">
        <ShoppingCart className="w-7 h-7 text-gray-900" />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Your Carts</h1>
      </div>
      <p className="text-sm text-gray-400 mb-8">
        {totalItems} items across {verticals.filter((v) => v.items.length > 0).length} platforms — ₹{totalValue.toLocaleString("en-IN")} total
      </p>

      <div className="flex flex-col gap-4">
        {verticals.map((v) => {
          const Icon = v.icon;
          const itemTotal = v.items.reduce((s, i) => s + i.price * i.qty, 0);
          const isEmpty = v.items.length === 0;

          return (
            <div
              key={v.name}
              className={`rounded-2xl border ${v.borderColor} bg-white transition-colors ${isEmpty ? "opacity-60" : ""}`}
            >
              {/* Header row */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl ${v.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${v.iconColor}`} />
                  </div>
                  <div>
                    <h2 className="text-[15px] font-bold text-gray-900">{v.name}</h2>
                    {!isEmpty && (
                      <p className="text-xs text-gray-400">
                        {v.items.length} item{v.items.length > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                  {v.badge && !isEmpty && (
                    <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${v.badge.color}`}>
                      <v.badge.icon className="w-3 h-3" />
                      {v.badge.label}
                    </span>
                  )}
                </div>
                {!isEmpty && (
                  <span className="text-base font-bold text-gray-900">
                    ₹{itemTotal.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* Items or empty state */}
              {isEmpty ? (
                <div className="px-5 py-5 text-center">
                  <p className="text-sm text-gray-400">No items yet</p>
                  <Link
                    href={`/${v.name.toLowerCase()}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${v.accentText} mt-2 hover:underline`}
                  >
                    Browse {v.name}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <>
                  <ul className="px-5 py-3 divide-y divide-gray-50">
                    {v.items.map((item) => (
                      <li key={item.name} className="flex items-center justify-between py-2.5">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm text-gray-800 truncate">{item.name}</p>
                          <p className="text-xs text-gray-400">Qty: {item.qty}</p>
                        </div>
                        <span className="text-sm font-semibold text-gray-700 flex-shrink-0 ml-4">
                          ₹{(item.price * item.qty).toLocaleString("en-IN")}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="px-5 pb-4">
                    <Link
                      href={v.href}
                      className={`flex items-center justify-center gap-2 w-full py-2.5 ${v.buttonBg} text-white text-sm font-semibold rounded-xl transition-colors`}
                    >
                      {v.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
