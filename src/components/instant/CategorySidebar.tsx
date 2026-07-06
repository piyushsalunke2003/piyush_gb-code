"use client";

import Link from "next/link";
import type { Category } from "@/types/product";
import { PARENT_CATEGORIES } from "@/data/instant-products";
import { LayoutGrid } from "lucide-react";

type CategorySidebarProps = {
  categories: Category[];
  activeCategoryId: string | null;
  onCategoryClick: (categoryId: string) => void;
};

export default function CategorySidebar({
  categories,
  activeCategoryId,
  onCategoryClick,
}: CategorySidebarProps) {
  // Build an emoji lookup from PARENT_CATEGORIES for richer sidebar items
  const emojiMap = Object.fromEntries(
    PARENT_CATEGORIES.map((pc) => [pc.id, pc.emoji])
  );

  return (
    <aside className="hidden lg:block w-[190px] flex-shrink-0">
      <div className="sticky top-[88px] bg-white rounded-xl border border-gray-100 overflow-hidden">
        {/* "All Categories" link at top */}
        <Link
          href="/instant/categories"
          className="flex items-center gap-2.5 px-3 py-2.5 border-b border-gray-100 text-[12px] font-semibold text-[#0C831F] hover:bg-green-50 transition-colors"
        >
          <LayoutGrid className="w-4 h-4 flex-shrink-0" />
          All Categories
        </Link>

        <nav className="flex flex-col">
          {categories.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            const emoji = emojiMap[cat.id] ?? "🛒";
            return (
              <button
                key={cat.id}
                onClick={() => onCategoryClick(cat.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-left transition-all text-[13px] border-l-[3px] ${
                  isActive
                    ? "bg-green-50 text-[#0C831F] font-semibold border-[#0C831F]"
                    : "text-[#363636] hover:bg-[#F8F8F8] border-transparent"
                }`}
              >
                <span className="text-base leading-none w-5 text-center flex-shrink-0">
                  {emoji}
                </span>
                <span className="leading-tight">{cat.name}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}