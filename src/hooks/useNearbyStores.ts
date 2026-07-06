"use client";

import { useEffect, useMemo, useState } from "react";
import { storeService } from "@/services/store.service";
import { inventoryService } from "@/services/inventory.service";
import {
  DEFAULT_BROWSING_RADIUS_KM,
  PUNE_DEMO_COORDS,
  useLocationStore,
} from "@/stores/useLocationStore";
import type { Store } from "@/data/instant-stores";

type StoreMatchFilter =
  | { type: "category"; id: string }
  | { type: "product"; id: string }
  | null;

export type NearbyStore = Store & { matchingCount: number };

export function useNearbyStores(matchFilter: StoreMatchFilter = null) {
  const {
    latitude,
    longitude,
    permission,
    browsingLocation,
    setBrowsingLocation,
    fetchLocation,
  } = useLocationStore();
  const [radius, setRadiusState] = useState(
    browsingLocation?.radiusKm ?? DEFAULT_BROWSING_RADIUS_KM
  );
  const [stores, setStores] = useState<NearbyStore[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isLoadingStores, setIsLoadingStores] = useState(false);

  useEffect(() => {
    if (browsingLocation?.mode === "gps" || browsingLocation?.mode === "manual") {
      if (latitude === undefined || longitude === undefined) {
        fetchLocation();
      }
      return;
    }

    if (browsingLocation?.mode === "city-fallback") {
      return;
    }

    if (permission !== "granted") {
      fetchLocation();
    }
  }, [browsingLocation, fetchLocation, latitude, longitude, permission]);

  useEffect(() => {
    async function loadStores() {
      const coords =
        browsingLocation?.coords ??
        (latitude !== undefined && longitude !== undefined
          ? { lat: latitude, lng: longitude }
          : null);

      if (!coords && browsingLocation?.mode !== "city-fallback") {
        return;
      }

      setIsLoadingStores(true);
      setSearchError(null);

      try {
        const nearby = coords
          ? await storeService.getNearbyStores({
              latitude: coords.lat,
              longitude: coords.lng,
              radiusKm: radius,
            })
          : await storeService.getStoresByCity({
              cityId: browsingLocation?.cityId ?? "pune",
            });

        const counts = await Promise.all(
          nearby.map(async (store) => {
            if (matchFilter?.type === "product") {
              return inventoryService.getMatchingCountForProduct(store.id, matchFilter.id);
            }

            if (matchFilter?.type === "category") {
              return inventoryService.getMatchingCountForCategory(store.id, matchFilter.id);
            }

            const inventory = await inventoryService.getStoreInventory(store.id);
            return inventory.length;
          })
        );

        const nearbyWithMatch = nearby.map((store, index) => ({
          ...store,
          matchingCount: counts[index],
        }));

        setStores(
          matchFilter
            ? nearbyWithMatch.filter((store) => store.matchingCount > 0)
            : nearbyWithMatch
        );
      } catch {
        setSearchError("Unable to fetch nearby stores right now. Please try again.");
      } finally {
        setIsLoadingStores(false);
      }
    }

    loadStores();
  }, [browsingLocation, latitude, longitude, matchFilter, radius]);

  const setRadius = (nextRadius: number) => {
    setRadiusState(nextRadius);
    if (browsingLocation) {
      setBrowsingLocation({
        ...browsingLocation,
        radiusKm: nextRadius,
      });
    }
  };

  const setCity = (cityId: string) => {
    setBrowsingLocation({
      mode: "city-fallback",
      coords: cityId === "pune" ? PUNE_DEMO_COORDS : null,
      cityId,
      radiusKm: radius,
    });
  };

  const isCoordinatesMode = Boolean(
    browsingLocation?.coords ||
      browsingLocation?.mode === "gps" ||
      browsingLocation?.mode === "manual"
  );
  const isCityFallbackMode =
    browsingLocation?.mode === "city-fallback" ||
    (browsingLocation?.mode === null && permission !== "granted");
  const selectedCityId =
    browsingLocation?.mode === "city-fallback" ? browsingLocation.cityId : null;

  const matchingCounts = useMemo(
    () => Object.fromEntries(stores.map((store) => [store.id, store.matchingCount])),
    [stores]
  );

  return {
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
  };
}
