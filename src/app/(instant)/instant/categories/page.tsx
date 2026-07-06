"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLocationStore } from "@/stores/useLocationStore";
import {
  PARENT_CATEGORIES,
  getCollectionHref,
} from "@/data/instant-products";
import { getNearbyStoresHrefForCategory } from "@/lib/instant-navigation";
import type { ParentCategory } from "@/data/instant-products";

export default function CategoriesPage() {
  const [activeId, setActiveId] = useState<string>(PARENT_CATEGORIES[0].id);
  const contentRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Sync sidebar highlight as user scrolls the right panel
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        root: contentRef.current,
        rootMargin: "-10% 0px -80% 0px",
        threshold: 0,
      }
    );

    PARENT_CATEGORIES.forEach((pc) => {
      const el = document.getElementById(`section-${pc.id}`);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const scrollToSection = (pc: ParentCategory) => {
    setActiveId(pc.id);
    document
      .getElementById(`section-${pc.id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectedStore = useLocationStore((s) => s.selectedStore);

  const buildCategoryHref = (categoryId: string) =>
    selectedStore ? getCollectionHref(categoryId) : getNearbyStoresHrefForCategory(categoryId);

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-6">
      {/* Page header */}
      <div className="mb-5">
        <div className="flex items-center gap-2 text-[13px] text-gray-400 mb-1">
          <Link href="/instant" className="hover:text-[#0C831F] transition-colors">
            Instant
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1C1C1C] font-medium">All Categories</span>
        </div>
        <h1 className="text-[22px] font-bold text-[#1C1C1C]">All Categories</h1>
        <p className="text-[13px] text-gray-500 mt-0.5">
          {PARENT_CATEGORIES.length} categories · delivered in 10 minutes
        </p>
      </div>

      {/* Main layout */}
      <div className="flex gap-0 rounded-xl border border-gray-200 overflow-hidden bg-white min-h-[80vh]">

        {/* ── Left Sidebar ── */}
        <aside className="w-[200px] flex-shrink-0 border-r border-gray-100 bg-[#FAFAFA]">
          <div className="sticky top-[88px] overflow-y-auto max-h-[calc(100vh-120px)]">
            {PARENT_CATEGORIES.map((pc) => {
              const isActive = activeId === pc.id;
              return (
                <button
                  key={pc.id}
                  onClick={() => scrollToSection(pc)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all border-l-[3px] ${
                    isActive
                      ? "bg-white border-[#0C831F] text-[#0C831F]"
                      : "border-transparent text-[#444] hover:bg-white hover:text-[#1C1C1C]"
                  }`}
                >
                  <span className="text-[18px] leading-none w-6 text-center flex-shrink-0">
                    {pc.emoji}
                  </span>
                  <span
                    className={`text-[13px] leading-tight ${
                      isActive ? "font-semibold" : "font-medium"
                    }`}
                  >
                    {pc.name}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ── Right Content ── */}
        <div
          ref={contentRef}
          className="flex-1 min-w-0 overflow-y-auto divide-y divide-gray-100"
        >
          {PARENT_CATEGORIES.map((pc) => (
            <section
              key={pc.id}
              id={`section-${pc.id}`}
              className="px-6 py-5 scroll-mt-4"
            >
              {/* Category heading */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[20px]">{pc.emoji}</span>
                  <h2 className="text-[15px] font-bold text-[#1C1C1C]">
                    {pc.name}
                  </h2>
                  <span className="text-[11px] text-gray-400 font-normal ml-1">
                    ({pc.subCategories.length})
                  </span>
                </div>
                <Link
                  href={buildCategoryHref(pc.id)}
                  className="text-[12px] font-semibold text-[#0C831F] hover:underline flex items-center gap-0.5"
                >
                  See all
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Subcategory chips */}
              <div className="flex flex-wrap gap-2">
                {pc.subCategories.map((sub) => (
                  <Link
                    key={sub.id}
                    href={buildCategoryHref(pc.id)}
                    className="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 bg-[#F8F8F8] text-[12px] font-medium text-[#363636] hover:border-[#0C831F] hover:text-[#0C831F] hover:bg-green-50 transition-all"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

      </div>
    </div>
  );
}
