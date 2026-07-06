"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  X,
  ShoppingCart,
  ChevronDown,
  MapPin,
  User,
  Zap,
} from "lucide-react";
import { useLocationStore } from "@/stores/useLocationStore";
import {
  summarizeCart,
  useInstantCartStore,
} from "@/stores/useInstantCartStore";
import { useClickOutside } from "@/hooks/useClickOutside";
import { loginMenuItems } from "@/config/navigation";
import { searchProducts } from "@/lib/search";
import { getCategoryByCollectionUuid } from "@/data/instant-products";
import InstantCartDrawer from "./InstantCartDrawer";

export default function InstantHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const loginRef = useClickOutside<HTMLDivElement>(closeLogin);

  const { location, fetchLocation, selectedStore } = useLocationStore();
  const pathname = usePathname();
  const searchString = typeof window !== "undefined" ? window.location.search.slice(1) : "";
  const cartsByStore = useInstantCartStore((s) => s.cartsByStore);
  const activeStoreCarts = useMemo(
    () =>
      Object.values(cartsByStore)
        .filter((cart) => cart.items.length > 0)
        .map(summarizeCart)
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [cartsByStore]
  );
  const totalItems = activeStoreCarts.reduce(
    (sum, cart) => sum + cart.itemCount,
    0
  );
  const totalPrice = activeStoreCarts.reduce(
    (sum, cart) => sum + cart.total,
    0
  );
  const currentStoreId = useMemo(() => {
    const match = pathname?.match(/^\/instant\/store\/([^/?#]+)/);
    return match ? decodeURIComponent(match[1]) : undefined;
  }, [pathname]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    await searchProducts(searchQuery);
  };

  useEffect(() => {
    const openCart = () => setCartOpen(true);
    window.addEventListener("instant-cart:open", openCart);
    return () => window.removeEventListener("instant-cart:open", openCart);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center gap-3 md:gap-5 h-[64px] md:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-1.5">
            <div className="w-8 h-8 rounded-lg bg-[#F8CB46] flex items-center justify-center">
              <span className="text-[#1C1C1C] font-extrabold text-sm">GB</span>
            </div>
            <span className="hidden sm:block text-[#1C1C1C] font-extrabold text-lg leading-none">
              Instant
            </span>
          </Link>

          {/* Delivery badge + Location */}
          <button
            onClick={fetchLocation}
            className="flex-shrink-0 hidden md:flex flex-col group"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[15px] font-extrabold text-[#1C1C1C]">
                Delivery in 10 minutes
              </span>
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-gray-400" />
              <span className="text-[13px] text-gray-500 group-hover:text-gray-700 transition-colors max-w-[180px] truncate">
                {location}
              </span>
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </div>
          </button>
          {selectedStore && (
            <Link
              href={(() => {
                const currentPath = `${pathname ?? "/instant"}${
                  searchString ? `?${searchString}` : ""
                }`;

                if (pathname?.startsWith("/instant/products/")) {
                  const productId = pathname.replace("/instant/products/", "");
                  return `/instant/nearby-stores?type=product&id=${encodeURIComponent(
                    productId
                  )}&redirect=${encodeURIComponent(currentPath)}`;
                }

                if (pathname?.startsWith("/instant/dc/")) {
                  const collectionUuid = pathname.replace("/instant/dc/", "");
                  const category = getCategoryByCollectionUuid(collectionUuid);
                  const categoryId = category?.id ?? "pc-veggies";
                  return `/instant/nearby-stores?type=category&id=${encodeURIComponent(
                    categoryId
                  )}&redirect=${encodeURIComponent(currentPath)}`;
                }

                return `/instant/nearby-stores?type=category&id=${encodeURIComponent(
                  "pc-veggies"
                )}&redirect=${encodeURIComponent(currentPath)}`;
              })()}
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-[#0C831F] bg-white px-3 py-2 text-sm font-semibold text-[#0C831F] hover:bg-green-50"
            >
              Change store: {selectedStore.name}
            </Link>
          )}

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 min-w-0 mx-2 md:mx-6">
            <div className="flex items-center bg-[#F8F8F8] border border-gray-100 rounded-xl overflow-hidden focus-within:border-[#0C831F] focus-within:ring-2 focus-within:ring-green-100 transition-all">
              <Search className="w-[18px] h-[18px] text-gray-400 ml-3 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for groceries, essentials & more"
                className="flex-1 bg-transparent px-3 py-2.5 md:py-3 text-sm text-[#1C1C1C] placeholder-gray-400 outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>

          {/* Login */}
          <div ref={loginRef} className="relative flex-shrink-0">
            <button
              onClick={() => setLoginOpen((v) => !v)}
              className="flex items-center gap-1.5 px-2 py-2 text-[#363636] hover:text-[#1C1C1C] transition-colors"
            >
              <User className="w-[18px] h-[18px]" />
              <span className="text-sm font-medium hidden lg:block">
                Login
              </span>
            </button>
            {loginOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg w-56 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800">
                    New customer?
                  </p>
                  <Link
                    href="/signup"
                    className="text-sm text-[#0C831F] font-medium hover:text-green-800"
                    onClick={closeLogin}
                  >
                    Sign Up
                  </Link>
                </div>
                <div className="py-1">
                  {loginMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeLogin}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Cart */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all flex-shrink-0 ${
              totalItems > 0
                ? "bg-[#0C831F] text-white hover:bg-[#0a7119] shadow-sm"
                : "bg-[#0C831F] text-white hover:bg-[#0a7119]"
            }`}
          >
            <ShoppingCart className="w-[18px] h-[18px]" />
            <span className="hidden md:block">
              {totalItems > 0
                ? `My Cart (${totalItems} · ₹${totalPrice.toLocaleString("en-IN")})`
                : "My Cart"}
            </span>
            {totalItems > 0 && (
              <span className="md:hidden bg-white text-[#0C831F] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center absolute -top-1 -right-1">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile: Delivery + Location row */}
        <div className="md:hidden flex items-center gap-2 pb-2.5 -mt-1">
          <div className="flex items-center gap-1 bg-[#0C831F] text-white text-[10px] font-bold px-2 py-0.5 rounded">
            <Zap className="w-2.5 h-2.5" />
            10 MIN
          </div>
          <button onClick={fetchLocation} className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="w-3 h-3" />
            <span className="max-w-[200px] truncate">{location}</span>
          </button>
        </div>
      </div>
      <InstantCartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        storeId={currentStoreId}
      />
    </header>
  );
}
