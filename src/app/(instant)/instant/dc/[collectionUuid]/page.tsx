import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, SlidersHorizontal } from "lucide-react";
import {
  INSTANT_CATEGORIES,
  PARENT_CATEGORIES,
  getCategoryByCollectionUuid,
  getCollectionHref,
  getProductsByCollectionUuid,
} from "@/data/instant-products";
import ProductCard from "@/components/instant/ProductCard";
import SelectedStoreGuard from "@/components/instant/SelectedStoreGuard";

type CollectionPageProps = {
  params: Promise<{
    collectionUuid: string;
  }>;
};

export function generateStaticParams() {
  return INSTANT_CATEGORIES.map((category) => ({
    collectionUuid: category.collectionUuid,
  }));
}

export default async function InstantCollectionPage({
  params,
}: CollectionPageProps) {
  const { collectionUuid } = await params;
  const category = getCategoryByCollectionUuid(collectionUuid);

  if (!category) {
    notFound();
  }

  const products = getProductsByCollectionUuid(collectionUuid);
  const parentCategory = PARENT_CATEGORIES.find((pc) => pc.id === category.id);

  return (
    <SelectedStoreGuard type="category" id={category.id}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-6">
      <div className="mb-5">
        <div className="flex items-center gap-2 text-[13px] text-gray-400 mb-1">
          <Link href="/instant" className="hover:text-[#0C831F] transition-colors">
            Instant
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            href="/instant/categories"
            className="hover:text-[#0C831F] transition-colors"
          >
            Categories
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1C1C1C] font-medium">{category.name}</span>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[24px] font-bold text-[#1C1C1C]">
              {category.name}
            </h1>
            <p className="text-[13px] text-gray-500 mt-1">
              {products.length} products in this collection
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-[12px] font-bold text-[#0C831F]">
              <Clock className="w-3.5 h-3.5" />
              10 min delivery
            </span>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-[#363636] hover:border-[#0C831F] hover:text-[#0C831F] transition-colors">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-5">
        <aside className="hidden lg:block w-[210px] flex-shrink-0">
          <div className="sticky top-[92px] overflow-hidden rounded-xl border border-gray-100 bg-white">
            <div className="border-b border-gray-100 px-3 py-2.5 text-[11px] font-bold uppercase tracking-wide text-gray-400">
              Collections
            </div>
            <nav className="max-h-[calc(100vh-160px)] overflow-y-auto">
              {PARENT_CATEGORIES.map((pc) => {
                const isActive = pc.id === category.id;
                return (
                  <Link
                    key={pc.id}
                    href={getCollectionHref(pc.id)}
                    className={`flex items-center gap-2.5 border-l-[3px] px-3 py-2.5 text-[13px] transition-colors ${
                      isActive
                        ? "border-[#0C831F] bg-green-50 font-semibold text-[#0C831F]"
                        : "border-transparent text-[#363636] hover:bg-[#F8F8F8]"
                    }`}
                  >
                    <span className="w-5 flex-shrink-0 text-center text-base leading-none">
                      {pc.emoji}
                    </span>
                    <span className="leading-tight">{pc.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {parentCategory && (
            <div className="mb-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {parentCategory.subCategories.map((sub) => (
                <span
                  key={sub.id}
                  className="inline-flex flex-shrink-0 items-center rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[12px] font-medium text-[#363636]"
                >
                  {sub.name}
                </span>
              ))}
            </div>
          )}

          {products.length > 0 ? (
            <div className="flex flex-wrap gap-3 md:gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-gray-100 bg-white px-6 py-16 text-center">
              <h2 className="text-base font-bold text-[#1C1C1C]">
                No products found
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                This collection is ready, but products have not been added yet.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
    </SelectedStoreGuard>
  );
}
