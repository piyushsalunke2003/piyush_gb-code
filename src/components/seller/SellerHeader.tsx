"use client";

import Link from "next/link";
import Logo from "@/components/shared/Logo";
import SearchBar from "@/components/shared/SearchBar";
import AccountMenu from "@/components/shared/AccountMenu";

const navItems = [
  { name: "Why Sell", href: "/become-a-seller/why" },
  { name: "How it Works", href: "/become-a-seller/how" },
  { name: "Pricing", href: "/become-a-seller/pricing" },
  { name: "Success Stories", href: "/become-a-seller/stories" },
  { name: "Seller Dashboard", href: "/become-a-seller/dashboard" },
  { name: "Resources", href: "/become-a-seller/resources" },
];

export default function SellerHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-rose-600">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3 md:gap-4">
          <Logo accentColor="text-white" />
          <SearchBar
            placeholder="Search seller resources, guides…"
            accentColor="hover:border-rose-300 focus-within:border-rose-300 focus-within:ring-rose-200"
            buttonBg="bg-rose-800 hover:bg-rose-900"
          />
          <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
            <AccountMenu
              hoverBorder="hover:border-rose-300"
              hoverBg="hover:bg-rose-500"
              hoverText="hover:text-white"
              signupColor="text-rose-600 hover:text-rose-700"
            />
            <Link
              href="/become-a-seller/register"
              className="hidden sm:flex items-center px-4 py-2 rounded-lg bg-white text-rose-600 font-semibold text-sm hover:bg-rose-50 transition-colors flex-shrink-0"
            >
              Start Selling
            </Link>
          </div>
        </div>
      </div>
      <nav className="bg-rose-700/90 backdrop-blur-sm border-b border-rose-500/30">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-rose-100 hover:text-white text-sm px-3 py-2.5 whitespace-nowrap hover:bg-white/10 rounded-md transition-colors"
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
