"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Zap,
  UtensilsCrossed,
  Wrench,
  Wallet,
  Store,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Platform = {
  id: string;
  name: string;
  tagline: string;
  icon: LucideIcon;
  href: string;
  gradient: string;
  image: string;
};

const platforms: Platform[] = [
  {
    id: "bazaar",
    name: "Bazaar",
    tagline: "Shop anything",
    icon: ShoppingBag,
    href: "/bazaar",
    gradient: "from-blue-600/90 to-indigo-700/90",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&q=80",
  },
  {
    id: "instant",
    name: "Instant",
    tagline: "10-min delivery",
    icon: Zap,
    href: "/instant",
    gradient: "from-amber-500/90 to-orange-600/90",
    image: "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=600&q=80",
  },
  {
    id: "food",
    name: "Food",
    tagline: "Order meals",
    icon: UtensilsCrossed,
    href: "/food",
    gradient: "from-orange-500/90 to-red-600/90",
    image: "https://images.unsplash.com/photo-1577308856961-8e9ec50d0c67?w=600&q=80",
  },
  {
    id: "services",
    name: "Services for You",
    tagline: "Book experts",
    icon: Wrench,
    href: "/services",
    gradient: "from-purple-600/90 to-indigo-700/90",
    image: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?w=600&q=80",
  },
  {
    id: "erupee",
    name: "e-₹ wallet",
    tagline: "Instant transfers",
    icon: Wallet,
    href: "/erupee",
    gradient: "from-emerald-600/90 to-green-700/90",
    image: "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=600&q=80",
  },
  {
    id: "become-a-seller",
    name: "Become a Seller",
    tagline: "Start free",
    icon: Store,
    href: "/become-a-seller",
    gradient: "from-rose-500/90 to-pink-700/90",
    image: "https://images.unsplash.com/photo-1449247666642-264389f5f5b1?w=600&q=80",
  },
];

export default function PlatformCards() {
  return (
    <section className="mt-8 sm:mt-10">
      <div className="flex items-baseline justify-between mb-5">
        <div>
          <h2 className="font-display text-lg sm:text-xl md:text-[22px] font-bold text-gray-900 tracking-tight">
            Everything on One Platform
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
            Six ways to use GlobalBaniya
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        {platforms.map((p) => {
          const Icon = p.icon;
          return (
            <Link
              key={p.id}
              href={p.href}
              className="group relative flex flex-col items-center justify-end text-center rounded-xl overflow-hidden h-[120px] sm:h-[140px] hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <img
                src={p.image}
                alt={p.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className={`absolute inset-0 ${p.gradient}`}
              />
              <div className="relative z-10 pb-3 sm:pb-4 px-2">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform duration-200">
                  <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white" />
                </div>
                <h3 className="font-display text-[12px] sm:text-[13px] font-bold text-white leading-tight drop-shadow-sm">
                  {p.name}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-white/70 mt-0.5 leading-tight">
                  {p.tagline}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
