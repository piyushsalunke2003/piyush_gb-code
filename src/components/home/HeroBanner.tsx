"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const SLIDE_DURATION = 5000;

const banners = [
  {
    id: 1,
    tag: "Bazaar",
    offer: "Up to 80% Off",
    headline: "The Market That Never Sleeps",
    stats: "5M+ Products · 2L+ Sellers · Free Shipping ₹499+",
    cta: "Shop Now",
    href: "/bazaar",
    image:
      "https://images.unsplash.com/photo-1604118464816-5e2bd7b863c2?w=1920&q=80",
    gradient: "from-blue-700 via-blue-700/95 via-55% to-blue-700/20",
    accentGradient: "from-blue-600 via-blue-700 to-indigo-900",
    offerBg: "bg-amber-400 text-amber-950",
  },
  {
    id: 2,
    tag: "Instant",
    offer: "10-Min Delivery",
    headline: "Blink and It's There",
    stats: "5000+ Items · 50+ Cities · Freshness Guaranteed",
    cta: "Order Now",
    href: "/instant",
    image:
      "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=1920&q=80",
    gradient: "from-amber-600 via-amber-600/95 via-55% to-amber-600/20",
    accentGradient: "from-amber-500 via-orange-500 to-orange-700",
    offerBg: "bg-white text-orange-700",
  },
  {
    id: 3,
    tag: "Food",
    offer: "₹125 Off First Order",
    headline: "Every Craving, Answered",
    stats: "50K+ Restaurants · 100+ Cuisines · Avg 30 Min Delivery",
    cta: "Order Food",
    href: "/food",
    image:
      "https://images.unsplash.com/photo-1577308856961-8e9ec50d0c67?w=1920&q=80",
    gradient: "from-orange-700 via-orange-700/95 via-55% to-orange-700/20",
    accentGradient: "from-orange-600 via-red-600 to-red-800",
    offerBg: "bg-amber-400 text-amber-950",
  },
  {
    id: 4,
    tag: "Services for You",
    offer: "Starting ₹149",
    headline: "Your Home Deserves the Best Hands",
    stats: "10K+ Verified Pros · 200+ Services · 4.8★ Rated",
    cta: "Book a Service",
    href: "/services",
    image:
      "https://images.unsplash.com/photo-1505798577917-a65157d3320a?w=1920&q=80",
    gradient: "from-purple-700 via-purple-700/95 via-55% to-purple-700/20",
    accentGradient: "from-purple-600 via-purple-700 to-indigo-900",
    offerBg: "bg-amber-400 text-amber-950",
  },
  {
    id: 5,
    tag: "e-₹ wallet",
    offer: "5% Cashback",
    headline: "Your Money, Supercharged",
    stats: "1Cr+ Users · Instant Transfers · Pay Bills in Seconds",
    cta: "Open Wallet",
    href: "/erupee",
    image:
      "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1920&q=80",
    gradient: "from-emerald-700 via-emerald-700/95 via-55% to-emerald-700/20",
    accentGradient: "from-emerald-600 via-green-600 to-green-900",
    offerBg: "bg-amber-400 text-amber-950",
  },
  {
    id: 6,
    tag: "Become a Seller",
    offer: "0% Commission",
    headline: "Your Hustle, Our Platform",
    stats: "3L+ Sellers · Free Onboarding · Next-Day Payouts",
    cta: "Start Selling",
    href: "/become-a-seller",
    image:
      "https://images.unsplash.com/photo-1449247666642-264389f5f5b1?w=1920&q=80",
    gradient: "from-rose-700 via-rose-700/95 via-55% to-rose-700/20",
    accentGradient: "from-rose-600 via-pink-600 to-pink-900",
    offerBg: "bg-white text-rose-700",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [slideKey, setSlideKey] = useState(0);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
    setSlideKey((k) => k + 1);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % banners.length);
    setSlideKey((k) => k + 1);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + banners.length) % banners.length);
    setSlideKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(next, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [current, isPaused, next, slideKey]);

  const banner = banners[current];

  return (
    <section
      className="relative h-[240px] sm:h-[280px] md:h-[320px] lg:h-[360px] overflow-hidden rounded-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── Background layers per slide ── */}
      {banners.map((b, i) => (
        <div
          key={b.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-hidden={i !== current}
        >
          {/* Full background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${b.image})` }}
          />
          {/* Gradient overlay: solid on left for text, fades to reveal image on right */}
          <div className={`absolute inset-0 bg-gradient-to-r ${b.gradient}`} />
          {/* Subtle top/bottom vignette for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25" />
        </div>
      ))}

      {/* ── Content ── */}
      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 flex items-center">
        <div className="flex-1 max-w-lg" key={slideKey}>
          {/* Tag + Offer badge */}
          <div
            className="flex items-center gap-2.5 mb-3 sm:mb-4 animate-fade-in-up"
            style={{ animationDelay: "0ms" }}
          >
            <span className="text-[11px] sm:text-xs font-semibold tracking-widest text-white/80 uppercase">
              {banner.tag}
            </span>
            <span
              className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm ${banner.offerBg}`}
            >
              {banner.offer}
            </span>
          </div>

          {/* Headline */}
          <h2
            className="font-display text-[24px] sm:text-[30px] md:text-[36px] lg:text-[42px] font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-sm animate-fade-in-up"
            style={{ animationDelay: "60ms" }}
          >
            {banner.headline}
          </h2>

          {/* Stats */}
          <p
            className="text-white/60 text-[11px] sm:text-xs md:text-[13px] mt-2.5 sm:mt-3 tracking-wide animate-fade-in-up"
            style={{ animationDelay: "120ms" }}
          >
            {banner.stats}
          </p>

          {/* CTA */}
          <div
            className="mt-5 sm:mt-6 animate-fade-in-up"
            style={{ animationDelay: "180ms" }}
          >
            <Link
              href={banner.href}
              className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all active:scale-[0.98]"
            >
              {banner.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Arrows ── */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-white hover:bg-black/30 transition-all"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-white hover:bg-black/30 transition-all"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* ── Progress segments ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 pb-3.5 sm:pb-4">
          <div className="flex gap-1.5 sm:gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                onClick={() => goTo(i)}
                className="flex-1 h-[3px] rounded-full bg-white/20 overflow-hidden cursor-pointer"
                aria-label={`Slide ${i + 1}`}
              >
                {i === current ? (
                  <div
                    key={slideKey}
                    className="h-full rounded-full bg-white/90 animate-progress-fill"
                    style={{
                      animationDuration: `${SLIDE_DURATION}ms`,
                      animationPlayState: isPaused ? "paused" : "running",
                    }}
                  />
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
