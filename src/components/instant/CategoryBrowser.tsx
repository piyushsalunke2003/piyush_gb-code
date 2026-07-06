"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLocationStore } from "@/stores/useLocationStore";
import { PARENT_CATEGORIES, getCollectionHref } from "@/data/instant-products";
import { getNearbyStoresHrefForCategory } from "@/lib/instant-navigation";
import type { ParentCategory } from "@/data/instant-products";

export default function CategoryBrowser() {
  const [activeParent, setActiveParent] = useState<ParentCategory>(
    PARENT_CATEGORIES[0]
  );

  const selectedStore = useLocationStore((s) => s.selectedStore);
  const buildCategoryHref = (categoryId: string) =>
    selectedStore ? getCollectionHref(categoryId) : getNearbyStoresHrefForCategory(categoryId);

  return (
    <div className="flex rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm">
      {/* ── Left Sidebar ── */}
      <aside className="w-[130px] sm:w-[148px] flex-shrink-0 bg-[#F8F9FA] border-r border-gray-100 overflow-y-auto max-h-[480px]">
        {PARENT_CATEGORIES.map((parent) => {
          const isActive = activeParent.id === parent.id;
          return (
            <button
              key={parent.id}
              onClick={() => setActiveParent(parent)}
              className={`w-full flex flex-col items-center gap-1.5 px-2 py-3 text-center transition-all border-l-[3px] relative ${
                isActive
                  ? "bg-white border-[#0C831F] text-[#0C831F]"
                  : "border-transparent text-[#555] hover:bg-white/60 hover:text-[#1C1C1C]"
              }`}
            >
              {/* Emoji icon badge */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform duration-150"
                style={{ backgroundColor: isActive ? parent.color : "#EFEFEF" }}
              >
                {parent.emoji}
              </div>
              <span
                className={`text-[11px] leading-tight font-medium line-clamp-2 ${
                  isActive ? "font-semibold text-[#0C831F]" : ""
                }`}
              >
                {parent.name}
              </span>
              {isActive && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[6px] border-r-white" />
              )}
            </button>
          );
        })}
      </aside>

      {/* ── Right: Subcategory Grid ── */}
      <div className="flex-1 min-w-0 overflow-y-auto max-h-[480px]">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center text-base"
              style={{ backgroundColor: activeParent.color }}
            >
              {activeParent.emoji}
            </span>
            <h3 className="text-[14px] font-bold text-[#1C1C1C]">
              {activeParent.name}
            </h3>
          </div>
          <Link
            href={buildCategoryHref(activeParent.id)}
            className="flex items-center gap-0.5 text-[12px] font-semibold text-[#0C831F] hover:underline"
          >
            See all
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-px bg-gray-100">
          {activeParent.subCategories.map((sub) => (
            <Link
              key={sub.id}
              href={buildCategoryHref(activeParent.id)}
              className="bg-white group flex flex-col items-center gap-2 p-3 hover:bg-[#F0FBF1] transition-colors"
            >
              {/* Image or emoji fallback */}
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F4F4F4] flex items-center justify-center flex-shrink-0 group-hover:shadow-sm transition-shadow">
                {sub.image ? (
                  <img
                    src={sub.image}
                    alt={sub.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <span className="text-2xl">{sub.emoji}</span>
                )}
              </div>
              <p className="text-[11px] font-medium text-[#363636] text-center leading-tight line-clamp-2 group-hover:text-[#0C831F] transition-colors">
                {sub.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
