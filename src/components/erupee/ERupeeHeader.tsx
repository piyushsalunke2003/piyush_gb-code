"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import Logo from "@/components/shared/Logo";
import SearchBar from "@/components/shared/SearchBar";
import AccountMenu from "@/components/shared/AccountMenu";

const navItems = [
  { name: "Send Money", href: "/erupee/send" },
  { name: "Pay Bills", href: "/erupee/bills" },
  { name: "Recharge", href: "/erupee/recharge" },
  { name: "Rewards", href: "/erupee/rewards" },
  { name: "History", href: "/erupee/history" },
  { name: "Offers", href: "/erupee/offers" },
];

export default function ERupeeHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-emerald-600">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3 md:gap-4">
          <Logo accentColor="text-white" />
          <div className="hidden md:flex items-center gap-1.5 bg-white/15 text-white text-xs font-bold px-2.5 py-1.5 rounded-full flex-shrink-0">
            <Shield className="w-3.5 h-3.5" />
            RBI Regulated
          </div>
          <SearchBar
            placeholder="Search transactions, contacts…"
            accentColor="hover:border-emerald-300 focus-within:border-emerald-300 focus-within:ring-emerald-200"
            buttonBg="bg-emerald-800 hover:bg-emerald-900"
          />
          <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
            <AccountMenu
              hoverBorder="hover:border-emerald-300"
              hoverBg="hover:bg-emerald-500"
              hoverText="hover:text-white"
              signupColor="text-emerald-600 hover:text-emerald-700"
            />
          </div>
        </div>
      </div>
      <nav className="bg-emerald-700/90 backdrop-blur-sm border-b border-emerald-500/30">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-emerald-100 hover:text-white text-sm px-3 py-2.5 whitespace-nowrap hover:bg-white/10 rounded-md transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
