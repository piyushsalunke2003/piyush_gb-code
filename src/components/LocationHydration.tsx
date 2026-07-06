"use client";

import { useEffect } from "react";
import {
  useLocationStore,
  LOCATION_STORE_KEY,
  type LocationPermissionState,
} from "@/stores/useLocationStore";
import type { Store } from "@/data/instant-stores";

function isStore(value: unknown): value is Store {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.logo === "string" &&
    typeof candidate.rating === "number" &&
    typeof candidate.openNow === "boolean" &&
    typeof candidate.eta === "string" &&
    typeof candidate.address === "string" &&
    typeof candidate.city === "string" &&
    typeof candidate.cityId === "string" &&
    typeof candidate.popularity === "number" &&
    typeof candidate.latitude === "number" &&
    typeof candidate.longitude === "number" &&
    Array.isArray(candidate.inventory)
  );
}

export default function LocationHydration() {
  const hydrate = useLocationStore((state) => state.hydrate);

  useEffect(() => {
    if (typeof window === "undefined") {
      hydrate({ isHydrated: true });
      return;
    }

    try {
      const raw = window.sessionStorage.getItem(LOCATION_STORE_KEY);
      if (!raw) {
        hydrate({ isHydrated: true });
        return;
      }

      type ParsedLocationState = Partial<{
        location: string;
        latitude?: number;
        longitude?: number;
        permission: string;
        selectedStore: unknown;
      }>;

      const parsed = JSON.parse(raw) as ParsedLocationState;

      hydrate({
        location: typeof parsed.location === "string" ? parsed.location : "Select Location",
        latitude: typeof parsed.latitude === "number" ? parsed.latitude : undefined,
        longitude: typeof parsed.longitude === "number" ? parsed.longitude : undefined,
        permission:
          parsed.permission === "granted" ||
          parsed.permission === "denied" ||
          parsed.permission === "requesting" ||
          parsed.permission === "unsupported" ||
          parsed.permission === "error"
            ? (parsed.permission as LocationPermissionState)
            : "idle",
        selectedStore: isStore(parsed.selectedStore) ? parsed.selectedStore : null,
        isHydrated: true,
      });
    } catch {
      hydrate({ isHydrated: true });
    }
  }, [hydrate]);

  return null;
}
