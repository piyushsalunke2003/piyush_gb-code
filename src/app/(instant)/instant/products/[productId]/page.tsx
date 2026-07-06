import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, Star, Truck } from "lucide-react";
import { SelectedStoreAddToCartButton } from "@/components/instant/AddToCartButton";
import SelectedStoreGuard from "@/components/instant/SelectedStoreGuard";
import {
  getCollectionHref,
  getProductByIdentifier,
  getProductIdentifier,
  INSTANT_PRODUCTS,
} from "@/data/instant-products";

type InstantProductPageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export function generateStaticParams() {
  return INSTANT_PRODUCTS.map((product) => ({
    productId: getProductIdentifier(product),
  }));
}

export default async function InstantProductPage({
  params,
}: InstantProductPageProps) {
  const { productId } = await params;
  const product = getProductByIdentifier(productId);

  if (!product) {
    notFound();
  }

  const hasDiscount =
    product.comparePrice && product.comparePrice > product.price;
  const discountPct = hasDiscount
    ? Math.round((1 - product.price / product.comparePrice!) * 100)
    : 0;

  return (
    <SelectedStoreGuard type="product" id={product.id}>
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6">
      <div className="mb-5 flex items-center gap-2 text-[13px] text-gray-400">
        <Link href="/instant" className="hover:text-[#0C831F] transition-colors">
          Instant
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={getCollectionHref(product.category.id)}
          className="hover:text-[#0C831F] transition-colors"
        >
          {product.category.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-medium text-[#1C1C1C]">{product.name}</span>
      </div>

      <div className="grid gap-8 rounded-lg border border-gray-100 bg-white p-4 md:grid-cols-[minmax(0,480px)_1fr] md:p-6">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-[#F8F8F8]">
          {hasDiscount && (
            <span className="absolute left-3 top-3 z-10 rounded-sm bg-[#538CEE] px-2 py-1 text-[11px] font-bold text-white">
              {discountPct}% OFF
            </span>
          )}
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-contain p-6"
          />
        </div>

        <div className="flex flex-col">
          <div className="mb-3 flex items-center gap-2 text-[12px] font-bold uppercase text-[#0C831F]">
            <Clock className="h-4 w-4" />
            10 min delivery
          </div>

          <h1 className="text-[26px] font-bold leading-tight text-[#1C1C1C] md:text-[32px]">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-[#757575]">{product.description}</p>
          <p className="mt-2 text-[12px] font-semibold text-gray-400">
            Product ID: {getProductIdentifier(product)}
          </p>

          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-green-50 px-2 py-1 text-[12px] font-bold text-[#0C831F]">
              <Star className="h-3.5 w-3.5 fill-current" />
              {product.rating}
            </span>
            <span className="text-[13px] text-gray-500">
              {product.reviewCount} reviews
            </span>
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-[12px] font-bold uppercase text-gray-400">
              Price
            </p>
            <div className="mt-2 flex items-end gap-3">
              <span className="text-[28px] font-bold leading-none text-[#1C1C1C]">
                ₹{product.price}
              </span>
              {hasDiscount && (
                <span className="text-[16px] leading-none text-[#757575] line-through">
                  ₹{product.comparePrice}
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 max-w-[220px]">
            <SelectedStoreAddToCartButton product={product} />
          </div>

          <div className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-[#315C38]">
            <div className="mb-1 flex items-center gap-2 font-bold text-[#0C831F]">
              <Truck className="h-4 w-4" />
              Instant delivery
            </div>
            Fresh stock from GlobalBaniya Instant with quick local fulfilment.
          </div>
        </div>
      </div>
    </div>
    </SelectedStoreGuard>
  );
}
