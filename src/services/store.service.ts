import type { Store } from "@/data/instant-stores";
import { INSTANT_STORES } from "@/data/instant-stores";

export type { Store };

export type NearbyStoreSearchParams = {
  latitude: number;
  longitude: number;
  radiusKm: number;
};

export type CityStoreSearchParams = {
  cityId: string;
  sort?: "popularity" | "rating";
};

const EARTH_RADIUS_KM = 6371;

function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

export const storeService = {
  async getNearbyStores({ latitude, longitude, radiusKm }: NearbyStoreSearchParams) {
    const stores = INSTANT_STORES.map((store) => ({
      ...store,
      distanceKm: getDistanceKm(latitude, longitude, store.latitude, store.longitude),
    }))
      .filter((store) => store.distanceKm <= radiusKm)
      .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));

    return Promise.resolve(stores);
  },

  async getStoresByCity({ cityId, sort = "popularity" }: CityStoreSearchParams) {
    const stores = INSTANT_STORES.filter((store) => store.cityId === cityId)
      .map((store) => ({ ...store, distanceKm: undefined }))
      .sort((a, b) => {
        if (sort === "rating") {
          return b.rating - a.rating;
        }
        return b.popularity - a.popularity;
      });

    return Promise.resolve(stores);
  },

  async getStoreById(storeId: string) {
    const store = INSTANT_STORES.find((item) => item.id === storeId);
    return Promise.resolve(store ?? null);
  },
};
