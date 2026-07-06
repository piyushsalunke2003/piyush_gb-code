"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useLocationStore } from "@/stores/useLocationStore";
import type { Product, Category } from "@/types/product";
import { getCollectionHref } from "@/data/instant-products";
import { getNearbyStoresHrefForCategory } from "@/lib/instant-navigation";
import ProductCard from "./ProductCard";

type ProductRowProps = {
  category: Category;
  products: Product[];
  sectionId: string;
  storeId: string;
  storeName: string;
};

export default function ProductRow({
  category,
  products,
  sectionId,
  storeId,
  storeName,
}: ProductRowProps) {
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
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  const selectedStore = useLocationStore((s) => s.selectedStore);
  const categoryHref = selectedStore
    ? getCollectionHref(category.id)
    : getNearbyStoresHrefForCategory(category.id);

  if (products.length === 0) return null;

  return (
    <section id={sectionId} className="scroll-mt-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg md:text-xl font-bold text-gray-900">
          {category.name}
        </h2>
        <Link
          href={categoryHref}
          className="flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700 hover:underline"
        >
          See all
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Scrollable row */}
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
          className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1"
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              storeId={storeId}
              storeName={storeName}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
