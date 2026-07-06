"use client";

import Link from "next/link";
import Logo from "@/components/shared/Logo";
import SearchBar from "@/components/shared/SearchBar";
import CartButton from "@/components/shared/CartButton";
import AccountMenu from "@/components/shared/AccountMenu";

const categories = [
  { name: "Electronics", href: "/bazaar/electronics" },
  { name: "Fashion", href: "/bazaar/fashion" },
  { name: "Home & Kitchen", href: "/bazaar/home-&-kitchen" },
  { name: "Books", href: "/bazaar/books" },
  { name: "Sports", href: "/bazaar/sports" },
  { name: "Beauty", href: "/bazaar/beauty" },
  { name: "Toys", href: "/bazaar/toys" },
  { name: "Automotive", href: "/bazaar/automotive" },
];

export default function BazaarHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-blue-600 text-white">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3 md:gap-4">
          <Logo accentColor="text-white" />
          <SearchBar
            placeholder="Search products on Bazaar…"
            accentColor="hover:border-blue-300 focus-within:border-blue-300 focus-within:ring-blue-200"
            buttonBg="bg-blue-800 hover:bg-blue-900"
          />
          <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
            <AccountMenu
              hoverBorder="hover:border-blue-300"
              hoverBg="hover:bg-blue-500"
              hoverText="hover:text-white"
              signupColor="text-blue-600 hover:text-blue-700"
            />
            <CartButton bg="bg-white/15 hover:bg-white/25" href="/bazaar/cart" />
          </div>
        </div>
      </div>
      <nav className="bg-blue-700/90 backdrop-blur-sm border-b border-blue-500/30">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="text-blue-100 hover:text-white text-sm px-3 py-2.5 whitespace-nowrap hover:bg-white/10 rounded-md transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
