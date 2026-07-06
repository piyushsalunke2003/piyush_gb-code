"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { MapPin, Star } from "lucide-react";
import ProductRow from "@/components/instant/ProductRow";
import CartToast from "@/components/instant/CartToast";
import { storeService, type Store } from "@/services/store.service";
import { inventoryService } from "@/services/inventory.service";
import { useLocationStore } from "@/stores/useLocationStore";
import type { Category, Product } from "@/types/product";

function formatDistance(distanceKm?: number) {
  if (distanceKm === undefined) {
    return "Distance unavailable";
  }

  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m away`;
  }

  return `${distanceKm.toFixed(1)} km away`;
}

function formatStoreCategory(category: string) {
  return category
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function InstantStorePage() {
  const params = useParams<{ storeId: string }>();
  const storeId = params.storeId;
  const { browsingLocation, selectedStore, selectStore } = useLocationStore();
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadStore() {
      setIsLoading(true);
      setError(null);

      try {
        const coords = browsingLocation?.coords;
        const nearbyStores = coords
          ? await storeService.getNearbyStores({
              latitude: coords.lat,
              longitude: coords.lng,
              radiusKm: 50,
            })
          : [];
        const storeDetails =
          nearbyStores.find((item) => item.id === storeId) ??
          (await storeService.getStoreById(storeId));

        if (!storeDetails) {
          setStore(null);
          setProducts([]);
          setError("Store not found.");
          return;
        }

        const inventory = await inventoryService.getStoreInventory(storeDetails.id);
        setStore(storeDetails);
        setProducts(inventory);

        if (selectedStore?.id !== storeDetails.id) {
          selectStore(storeDetails);
        }
      } catch {
        setError("Unable to load this store right now.");
      } finally {
        setIsLoading(false);
      }
    }

    loadStore();
  }, [browsingLocation?.coords, selectStore, selectedStore?.id, storeId]);

  const groupedProducts = useMemo(() => {
    return products.reduce<Array<{ category: Category; products: Product[] }>>(
      (groups, product) => {
        const existing = groups.find((group) => group.category.id === product.category.id);
        if (existing) {
          existing.products.push(product);
          return groups;
        }

        groups.push({ category: product.category, products: [product] });
        return groups;
      },
      []
    );
  }, [products]);

  if (isLoading) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          Loading store inventory...
        </div>
      </div>
    );
  }

  if (error || !store) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center text-sm text-red-700">
          {error ?? "Store not found."}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <Image
              src={store.logo}
              alt={store.name}
              width={96}
              height={96}
              unoptimized
              className="h-24 w-24 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0C831F]">
                {formatStoreCategory(store.category)}
              </p>
              <h1 className="mt-2 text-3xl font-bold text-[#1C1C1C]">
                {store.name}
              </h1>
              <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  {store.address}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 text-[#0C831F]" />
                  {store.rating.toFixed(1)}
                </span>
                <span>{formatDistance(store.distanceKm)}</span>
                <span>{store.eta}</span>
              </div>
            </div>
          </div>
        </div>

        {groupedProducts.length === 0 ? (
          <div className="mt-6 rounded-lg border border-gray-200 bg-[#fafafa] p-8 text-center text-sm text-gray-500">
            This store does not have any inventory available right now.
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {groupedProducts.map((group) => (
              <ProductRow
                key={group.category.id}
                category={group.category}
                products={group.products}
                sectionId={`${store.id}-${group.category.id}`}
                storeId={store.id}
                storeName={store.name}
              />
            ))}
          </div>
        )}
      </div>

      <CartToast />
    </>
  );
}
