"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import type { PromoBanner } from "@/data/instant-products";

type PromoBannerCarouselProps = {
  banners: PromoBanner[];
};

export default function PromoBannerCarousel({
  banners,
}: PromoBannerCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative group/scroll">
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover/scroll:opacity-100 transition-opacity hover:bg-gray-50"
        >
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover/scroll:opacity-100 transition-opacity hover:bg-gray-50"
        >
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      )}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1"
      >
        {banners.map((banner) => (
          <Link
            key={banner.id}
            href={banner.ctaHref}
            className={`flex-shrink-0 w-[260px] md:w-[300px] rounded-2xl bg-gradient-to-br ${banner.bgGradient} p-5 md:p-6 flex flex-col justify-between min-h-[130px] hover:shadow-lg transition-shadow`}
          >
            <div>
              <h3
                className={`text-base md:text-lg font-bold ${banner.textColor} leading-tight`}
              >
                {banner.title}
              </h3>
              <p className={`text-xs ${banner.textColor} opacity-80 mt-1`}>
                {banner.subtitle}
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold ${banner.textColor} opacity-90 mt-3`}
            >
              {banner.ctaText}
              <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
