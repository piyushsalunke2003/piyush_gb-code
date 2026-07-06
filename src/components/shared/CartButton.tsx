"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";

type CartButtonProps = {
  bg?: string;
  href?: string;
};

export default function CartButton({
  bg = "bg-green-600 hover:bg-green-700",
  href = "/cart",
}: CartButtonProps) {
  const cartCount = 0;

  return (
    <Link
      href={href}
      className={`relative flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-lg ${bg} text-white transition-colors`}
    >
      <ShoppingCart className="w-4 h-4" />
      <span className="text-sm font-medium hidden md:block">Cart</span>
      {cartCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
          {cartCount}
        </span>
      )}
    </Link>
  );
}
