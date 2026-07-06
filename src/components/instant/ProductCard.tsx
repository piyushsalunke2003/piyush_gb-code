"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import type { Product } from "@/types/product";
import { getNearbyStoresHrefForProduct } from "@/lib/instant-navigation";
import { useLocationStore } from "@/stores/useLocationStore";
import AddToCartButton from "./AddToCartButton";

type ProductCardProps = {
  product: Product;
  storeId?: string;
  storeName?: string;
};

export default function ProductCard({
  product,
  storeId,
  storeName,
}: ProductCardProps) {
  const selectedStore = useLocationStore((s) => s.selectedStore);
  const activeStoreId = storeId ?? selectedStore?.id;
  const activeStoreName = storeName ?? selectedStore?.name;
  const nearbyHref = getNearbyStoresHrefForProduct(product);
  const hasDiscount =
    product.comparePrice && product.comparePrice > product.price;
  const discountPct = hasDiscount
    ? Math.round((1 - product.price / product.comparePrice!) * 100)
    : 0;

  return (
    <div className="w-[154px] md:w-[170px] flex-shrink-0 flex flex-col bg-white rounded-lg border-[0.5px] border-[#DDDDDD] hover:shadow-md transition-shadow">
      <Link
        href={nearbyHref}
        className="block rounded-t-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C831F] focus-visible:ring-offset-2"
      >
        <div className="relative p-2.5 pb-1">
          {hasDiscount && (
            <span className="absolute top-1 left-1 z-10 text-[9px] font-bold text-white bg-[#538CEE] px-1.5 py-[2px] rounded-sm">
              {discountPct}% OFF
            </span>
          )}
          {product.tags?.includes("bestseller") && !hasDiscount && (
            <span className="absolute top-1 left-1 z-10 text-[9px] font-bold text-[#1C1C1C] bg-[#F8CB46] px-1.5 py-[2px] rounded-sm">
              Bestseller
            </span>
          )}
          <div className="aspect-square bg-[#F8F8F8] rounded flex items-center justify-center overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className={`w-full h-full object-contain ${!product.inStock ? "opacity-25 grayscale" : ""}`}
              loading="lazy"
            />
          </div>
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold text-[#757575] bg-white/90 px-2 py-0.5 rounded">
                Out of stock
              </span>
            </div>
          )}
        </div>

        <div className="px-2.5">
          <div className="flex items-center gap-1 mb-1.5">
            <Zap className="w-[10px] h-[10px] text-[#0C831F]" />
            <span className="text-[10px] font-bold text-[#757575] uppercase">
              10 Mins
            </span>
          </div>

          <p className="text-[13px] text-[#1C1C1C] leading-[1.3] line-clamp-2 min-h-[34px]">
            {product.name}
          </p>

          <p className="text-[12px] text-[#757575] mt-0.5 mb-2">
            {product.description}
          </p>
        </div>
      </Link>

      <div className="mt-auto px-2.5 pb-2.5">
        <div className="mt-auto flex items-end justify-between gap-2">
          <Link
            href={nearbyHref}
            className="min-w-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C831F] focus-visible:ring-offset-2"
          >
            <p className="text-[14px] font-bold text-[#1C1C1C] leading-none">
              ₹{product.price}
            </p>
            {hasDiscount && (
              <p className="text-[11px] text-[#757575] line-through leading-none mt-0.5">
                ₹{product.comparePrice}
              </p>
            )}
          </Link>
          {activeStoreId && activeStoreName ? (
            <div className="w-[82px]">
              <AddToCartButton
                product={product}
                storeId={activeStoreId}
                storeName={activeStoreName}
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
