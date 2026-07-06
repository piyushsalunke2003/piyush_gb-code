import { create } from "zustand";
import type { Store } from "@/data/instant-stores";

export type LocationPermissionState =
  | "idle"
  | "requesting"
  | "granted"
  | "denied"
  | "unsupported"
  | "error";

export type BrowsingLocationMode = "gps" | "manual" | "city-fallback" | null;

type PersistedLocationState = {
  location: string;
  latitude?: number;
  longitude?: number;
  permission: LocationPermissionState;
  selectedStore: Store | null;
  browsingLocation?: {
    mode: BrowsingLocationMode;
    coords: { lat: number; lng: number } | null;
    cityId: string | null;
    radiusKm: number;
  } | null;
};

interface LocationState {
  location: string;
  latitude?: number;
  longitude?: number;
  isLoading: boolean;
  permission: LocationPermissionState;
  selectedStore: Store | null;
  browsingLocation: {
    mode: BrowsingLocationMode;
    coords: { lat: number; lng: number } | null;
    cityId: string | null;
    radiusKm: number;
  } | null;
  isHydrated: boolean;
  hydrate: (state: Partial<PersistedLocationState> & { isHydrated: true }) => void;
  setLocation: (location: string) => void;
  setBrowsingLocation: (value: LocationState["browsingLocation"]) => void;
  fetchLocation: () => void;
  selectStore: (store: Store) => void;
  clearStore: () => void;
}

export const STORAGE_KEY = "gb_instant_location_state";
export const LOCATION_STORE_KEY = STORAGE_KEY;
export const DEFAULT_BROWSING_RADIUS_KM = 12;
export const PUNE_DEMO_COORDS = { lat: 18.5204, lng: 73.8567 };

const DEFAULT_BROWSING_LOCATION: NonNullable<LocationState["browsingLocation"]> = {
  mode: "city-fallback",
  coords: PUNE_DEMO_COORDS,
  cityId: "pune",
  radiusKm: DEFAULT_BROWSING_RADIUS_KM,
};

function updatePersistedLocationState(
  partial: Partial<PersistedLocationState>
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const existing = raw
      ? (JSON.parse(raw) as PersistedLocationState)
      : {
          location: "Select Location",
          permission: "idle" as LocationPermissionState,
          selectedStore: null,
        };
    const next = { ...existing, ...partial };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
}

export const useLocationStore = create<LocationState>((set) => ({
  location: "Select Location",
  latitude: undefined,
  longitude: undefined,
  isLoading: false,
  permission: "idle",
  selectedStore: null,
  browsingLocation: DEFAULT_BROWSING_LOCATION,
  isHydrated: false,
  hydrate: (hydrateState) =>
    set((state) => ({
      ...state,
      ...hydrateState,
    })),

  setLocation: (location) => {
    set((state) => {
      const next = { ...state, location };
      updatePersistedLocationState({ location });
      return next;
    });
  },

  setBrowsingLocation: (browsingLocation) => {
    set((state) => {
      const next = { ...state, browsingLocation };
      updatePersistedLocationState({ browsingLocation } as Partial<PersistedLocationState>);
      return next;
    });
  },

  fetchLocation: () => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      set({
        location: "Location not supported",
        permission: "unsupported",
        isLoading: false,
      });
      updatePersistedLocationState({
        location: "Location not supported",
        permission: "unsupported",
      });
      return;
    }

    set({ isLoading: true, permission: "requesting" });
    updatePersistedLocationState({ permission: "requesting" });

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&zoom=10`,
            { headers: { Accept: "application/json" } }
          );
          const data = await res.json();
          const addr = data.address ?? {};
          const city =
            addr.city ?? addr.town ?? addr.village ?? addr.county ?? "";
          const state = addr.state ?? "";
          const display =
            city && state
              ? `${city}, ${state}`
              : city || state || "Location found";

          set((state) => ({
            location: display,
            latitude,
            longitude,
            isLoading: false,
            permission: "granted",
            browsingLocation: {
              mode: "gps",
              coords: { lat: latitude, lng: longitude },
              cityId: null,
              radiusKm: state.browsingLocation?.radiusKm ?? DEFAULT_BROWSING_RADIUS_KM,
            },
          }));
          updatePersistedLocationState({
            location: display,
            latitude,
            longitude,
            permission: "granted",
            browsingLocation: {
              mode: "gps",
              coords: { lat: latitude, lng: longitude },
              cityId: null,
              radiusKm: DEFAULT_BROWSING_RADIUS_KM,
            },
          });
        } catch {
          set({
            location: "Location unavailable",
            isLoading: false,
            permission: "error",
          });
          updatePersistedLocationState({
            location: "Location unavailable",
            permission: "error",
          });
        }
      },
      (error) => {
        const denied = error.code === error.PERMISSION_DENIED;
        const nextLocation = denied
          ? "Location access denied"
          : "Enable location access";

        set((state) => ({
          location: nextLocation,
          isLoading: false,
          permission: denied ? "denied" : "error",
          browsingLocation: state.browsingLocation?.mode
            ? state.browsingLocation
            : {
                mode: "city-fallback",
                coords: PUNE_DEMO_COORDS,
                cityId: "pune",
                radiusKm: DEFAULT_BROWSING_RADIUS_KM,
              },
        }));
        updatePersistedLocationState({
          location: nextLocation,
          permission: denied ? "denied" : "error",
          browsingLocation: {
            mode: "city-fallback",
            coords: PUNE_DEMO_COORDS,
            cityId: "pune",
            radiusKm: DEFAULT_BROWSING_RADIUS_KM,
          },
        });
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  },

  selectStore: (store) => {
    set({ selectedStore: store });
    updatePersistedLocationState({ selectedStore: store });
  },
  clearStore: () => {
    set({ selectedStore: null });
    updatePersistedLocationState({ selectedStore: null });
  },
}));
