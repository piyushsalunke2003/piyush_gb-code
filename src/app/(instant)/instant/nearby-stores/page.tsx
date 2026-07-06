"use client";

import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Activity, Pin } from "lucide-react";
import { StoreCard } from "@/components/instant/StoreCard";
import { INSTANT_CATEGORIES, getProductByIdentifier } from "@/data/instant-products";
import { OPERATING_CITIES } from "@/config/site";
import { useNearbyStores } from "@/hooks/useNearbyStores";
import { useLocationStore } from "@/stores/useLocationStore";
import type { Store } from "@/data/instant-stores";

function CityPicker({
  value,
  onChange,
  className = "",
}: {
  value: string | null;
  onChange: (cityId: string) => void;
  className?: string;
}) {
  return (
    <label className={`flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm ${className}`}>
      <span className="font-semibold text-gray-700">City</span>
      <select
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        className="bg-transparent font-medium text-gray-700 outline-none"
      >
        <option value="">Select city</option>
        {OPERATING_CITIES.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function NearbyStoresContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    location,
    isLoading,
    selectedStore,
    selectStore,
    clearStore,
  } = useLocationStore();

  const type = searchParams.get("type") ?? "category";
  const id = searchParams.get("id") ?? "";
  const redirect = searchParams.get("redirect") ?? "/instant";

  const activeCategory = INSTANT_CATEGORIES.find((cat) => cat.id === id);
  const activeProduct = id ? getProductByIdentifier(id) : null;
  const matchFilter = useMemo(() => {
    if (type === "product" && activeProduct) {
      return { type: "product" as const, id: activeProduct.id };
    }

    if (type === "category" && activeCategory) {
      return { type: "category" as const, id: activeCategory.id };
    }

    return null;
  }, [activeCategory, activeProduct, type]);
  const {
    stores,
    matchingCounts,
    searchError,
    isLoadingStores,
    radius,
    setRadius,
    setCity,
    isCoordinatesMode,
    isCityFallbackMode,
    selectedCityId,
  } = useNearbyStores(matchFilter);

  const destinationDescription =
    type === "product" && activeProduct
      ? activeProduct.name
      : type === "category" && activeCategory
        ? activeCategory.name
        : "your selection";

  const handleStoreSelect = (store: Store) => {
    selectStore(store);
    router.push(redirect);
  };

  const handleChangeStore = () => {
    clearStore();
    router.push(`/instant/nearby-stores?type=${type}&id=${encodeURIComponent(id)}&redirect=${encodeURIComponent(redirect)}`);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0C831F]">Nearby stores</p>
          <h1 className="mt-3 text-3xl font-bold text-[#1C1C1C]">Choose a store for {destinationDescription}</h1>
          <p className="mt-2 max-w-2xl text-sm text-gray-500">
            Browse items available in the selected store only. Change filter type or store later from the Instant header.
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white px-5 py-4 shadow-sm">
          <p className="text-sm font-semibold text-gray-700">Your location</p>
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <Activity className="h-4 w-4 text-[#0C831F]" />
            <span>{isLoading ? "Fetching location..." : location}</span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
            <Pin className="h-4 w-4 text-gray-400" />
            <span>{radius} km radius</span>
          </div>
        </div>
      </div>

      {isCityFallbackMode && (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">Choose your city</p>
              <p className="mt-1 text-amber-700">Pick a city to see popular stores when location coordinates are unavailable.</p>
            </div>
            <CityPicker value={selectedCityId} onChange={setCity} />
          </div>
        </div>
      )}

      {isCoordinatesMode && (
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-700">Delivery radius</p>
              <p className="text-sm text-gray-500">Stores inside the selected radius update automatically.</p>
            </div>
            <div className="w-full sm:w-[320px]">
              <input
                type="range"
                min="1"
                max="50"
                value={radius}
                onChange={(event) => setRadius(Number(event.target.value))}
                className="w-full"
              />
              <div className="mt-2 flex justify-between text-xs text-gray-500">
                <span>1 km</span>
                <span>50 km</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-700">{stores.length} stores found</p>
          <p className="text-sm text-gray-500">Showing only stores with matching inventory.</p>
        </div>
        <div className="flex items-center gap-2">
          {isCityFallbackMode && selectedCityId && (
            <CityPicker value={selectedCityId} onChange={setCity} className="text-xs" />
          )}
          {selectedStore && (
            <button
              type="button"
              onClick={handleChangeStore}
              className="rounded-full border border-[#0C831F] bg-white px-4 py-2 text-sm font-semibold text-[#0C831F] hover:bg-green-50"
            >
              Change store
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {isLoadingStores ? (
          <div className="rounded-lg border border-gray-200 bg-[#fafafa] p-8 text-center text-sm text-gray-500">
            Loading nearby stores...
          </div>
        ) : searchError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center text-sm text-red-700">
            {searchError}
          </div>
        ) : stores.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-[#fafafa] p-8 text-center text-sm text-gray-500">
            No nearby stores found with matching inventory. Try increasing the radius or come back later.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {stores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                matchingCount={matchingCounts[store.id] ?? 0}
                onSelect={() => handleStoreSelect(store)}
                actionLabel="Select store"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function NearbyStoresPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
          <div className="rounded-lg border border-gray-200 bg-[#fafafa] p-8 text-center text-sm text-gray-500">
            Loading nearby stores...
          </div>
        </div>
      }
    >
      <NearbyStoresContent />
    </Suspense>
  );
}
