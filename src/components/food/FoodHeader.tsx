"use client";

import Link from "next/link";
import Logo from "@/components/shared/Logo";
import SearchBar from "@/components/shared/SearchBar";
import CartButton from "@/components/shared/CartButton";
import AccountMenu from "@/components/shared/AccountMenu";

const cuisines = [
  { name: "Biryani", href: "/food/biryani" },
  { name: "Pizza", href: "/food/pizza" },
  { name: "Chinese", href: "/food/chinese" },
  { name: "South Indian", href: "/food/south-indian" },
  { name: "Burgers", href: "/food/burgers" },
  { name: "Desserts", href: "/food/desserts" },
  { name: "Healthy", href: "/food/healthy" },
  { name: "North Indian", href: "/food/north-indian" },
];

export default function FoodHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-orange-500">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3 md:gap-4">
          <Logo accentColor="text-white" />
          <SearchBar
            placeholder="Search restaurants & cuisines…"
            accentColor="hover:border-orange-300 focus-within:border-orange-300 focus-within:ring-orange-200"
            buttonBg="bg-orange-700 hover:bg-orange-800"
          />
          <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
            <AccountMenu
              hoverBorder="hover:border-orange-300"
              hoverBg="hover:bg-orange-400"
              hoverText="hover:text-white"
              signupColor="text-orange-600 hover:text-orange-700"
            />
            <CartButton bg="bg-white/20 hover:bg-white/30" href="/food/cart" />
          </div>
        </div>
      </div>
      <nav className="bg-orange-600/90 backdrop-blur-sm border-b border-orange-400/30">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {cuisines.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="text-orange-100 hover:text-white text-sm px-3 py-2.5 whitespace-nowrap hover:bg-white/10 rounded-md transition-colors"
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
