"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  ShoppingCart,
  ChevronDown,
  User,
  Globe,
  X,
  Loader2,
} from "lucide-react";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useCurrencyStore } from "@/stores/useCurrencyStore";
import { useLocationStore } from "@/stores/useLocationStore";
import { useClickOutside } from "@/hooks/useClickOutside";
import { languages } from "@/config/languages";
import { currencies } from "@/config/currencies";
import { loginMenuItems } from "@/config/navigation";
import { searchProducts } from "@/lib/search";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobilePrefsOpen, setMobilePrefsOpen] = useState(false);
  const [cartCount] = useState(0);

  const { selectedLanguage, setLanguage } = useLanguageStore();
  const { selectedCurrency, setCurrency } = useCurrencyStore();
  const { location, isLoading, fetchLocation, isHydrated } = useLocationStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const closeLang = useCallback(() => setLangOpen(false), []);
  const closeCurrency = useCallback(() => setCurrencyOpen(false), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const closeMobilePrefs = useCallback(() => setMobilePrefsOpen(false), []);

  const langRef = useClickOutside<HTMLDivElement>(closeLang);
  const currencyRef = useClickOutside<HTMLDivElement>(closeCurrency);
  const loginRef = useClickOutside<HTMLDivElement>(closeLogin);
  const mobilePrefsRef = useClickOutside<HTMLDivElement>(closeMobilePrefs);

  const closeAllDropdowns = () => {
    setLangOpen(false);
    setCurrencyOpen(false);
    setLoginOpen(false);
    setMobilePrefsOpen(false);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    await searchProducts(searchQuery);
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3 md:gap-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 flex items-center gap-1.5">
          <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">GB</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-green-700 font-bold text-lg leading-none">
              Global
            </span>
            <span className="text-gray-800 font-bold text-lg leading-none">
              Baniya
            </span>
          </div>
        </Link>

        {/* Location */}
        <button
          onClick={fetchLocation}
          className="flex-shrink-0 flex items-center gap-1.5 group"
        >
          <MapPin className="w-5 h-5 text-green-600 flex-shrink-0" />
          <div className="hidden lg:block text-left">
            <p className="text-[10px] text-gray-400 leading-none mb-0.5">
              Deliver to
            </p>
            <p className="text-sm font-semibold text-gray-800 leading-none flex items-center gap-1 group-hover:text-green-700 transition-colors">
              {mounted && isHydrated ? (
                isLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    {location.length > 20
                      ? location.slice(0, 20) + "…"
                      : location}
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                  </>
                )
              ) : (
                "Select Location"
              )}
            </p>
          </div>
        </button>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 min-w-0">
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg overflow-hidden hover:border-green-500 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100 transition-all">
            <Search className="w-4 h-4 text-gray-400 ml-2.5 sm:ml-3 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, food, services…"
              className="flex-1 bg-transparent px-2 sm:px-3 py-2 sm:py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none min-w-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-1.5 sm:px-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="hidden sm:block bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 text-sm font-medium transition-colors flex-shrink-0"
            >
              Search
            </button>
          </div>
        </form>

        {/* Right Controls */}
        <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
          {/* Language — Desktop */}
          <div ref={langRef} className="relative hidden lg:block">
            <button
              onClick={() => {
                closeAllDropdowns();
                setLangOpen((v) => !v);
              }}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
            >
              <Globe className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium">
                {selectedLanguage.code.toUpperCase()}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-1 w-44 z-50 max-h-80 overflow-y-auto">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang);
                      setLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      selectedLanguage.code === lang.code
                        ? "text-green-700 font-medium bg-green-50"
                        : "text-gray-700"
                    }`}
                  >
                    <span>{lang.nativeLabel}</span>
                    <span className="text-xs text-gray-400">
                      {lang.code.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Currency — Desktop */}
          <div ref={currencyRef} className="relative hidden lg:block">
            <button
              onClick={() => {
                closeAllDropdowns();
                setCurrencyOpen((v) => !v);
              }}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
            >
              <span className="text-base leading-none">
                {selectedCurrency.flag}
              </span>
              <span className="text-sm font-medium">
                {selectedCurrency.code}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
            {currencyOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-1 w-48 z-50">
                {currencies.map((cur) => (
                  <button
                    key={cur.code}
                    onClick={() => {
                      setCurrency(cur);
                      setCurrencyOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      selectedCurrency.code === cur.code
                        ? "text-green-700 font-medium bg-green-50"
                        : "text-gray-700"
                    }`}
                  >
                    <span className="text-base">{cur.flag}</span>
                    <span>
                      {cur.symbol} {cur.code}
                    </span>
                    <span className="ml-auto text-xs text-gray-400">
                      {cur.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Preferences */}
          <div ref={mobilePrefsRef} className="relative lg:hidden">
            <button
              onClick={() => {
                closeAllDropdowns();
                setMobilePrefsOpen((v) => !v);
              }}
              className="flex items-center gap-1 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
              aria-label="Language and currency"
            >
              <Globe className="w-4 h-4 text-gray-500" />
              <span className="text-xs font-medium hidden sm:inline">
                {selectedCurrency.symbol}
              </span>
            </button>
            {mobilePrefsOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setMobilePrefsOpen(false)}
                />
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-2 w-56 z-50 max-h-[70vh] overflow-y-auto">
                  <div className="flex items-center justify-between px-3 pb-1.5 border-b border-gray-100 mb-1.5">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                      Preferences
                    </span>
                    <button
                      onClick={() => setMobilePrefsOpen(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-3 mb-1">
                    Language
                  </p>
                  <div className="grid grid-cols-2 gap-1 px-2 mb-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setLanguage(lang)}
                        className={`text-left px-2 py-1.5 rounded-lg text-sm transition-colors ${
                          selectedLanguage.code === lang.code
                            ? "bg-green-50 text-green-700 font-medium"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {lang.nativeLabel}
                      </button>
                    ))}
                  </div>

                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-3 mb-1">
                    Currency
                  </p>
                  <div className="grid grid-cols-2 gap-1 px-2">
                    {currencies.map((cur) => (
                      <button
                        key={cur.code}
                        onClick={() => setCurrency(cur)}
                        className={`flex items-center gap-1.5 text-left px-2 py-1.5 rounded-lg text-sm transition-colors ${
                          selectedCurrency.code === cur.code
                            ? "bg-green-50 text-green-700 font-medium"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span>{cur.flag}</span>
                        {cur.code}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Login */}
          <div ref={loginRef} className="relative">
            <button
              onClick={() => {
                closeAllDropdowns();
                setLoginOpen((v) => !v);
              }}
              className="flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all text-gray-700 hover:text-green-700"
            >
              <User className="w-4 h-4" />
              <span className="text-sm font-medium hidden md:block">
                Login
              </span>
              <ChevronDown className="w-3 h-3 text-gray-400 hidden md:block" />
            </button>
            {loginOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg w-56 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800">
                    New customer?
                  </p>
                  <Link
                    href="/signup"
                    className="text-sm text-green-600 font-medium hover:text-green-700"
                    onClick={() => setLoginOpen(false)}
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
                        onClick={() => setLoginOpen(false)}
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
          <Link
            href="/cart"
            className="relative flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm font-medium hidden md:block">
              Cart
            </span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
