"use client";

import { Clock, Star } from "lucide-react";
import Image from "next/image";
import type { Store } from "@/data/instant-stores";

type StoreCardProps = {
  store: Store;
  matchingCount?: number;
  onSelect: () => void;
  actionLabel?: string;
};

function formatDistance(distanceKm?: number) {
  if (distanceKm === undefined) {
    return "Nearby";
  }

  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`;
  }

  return `${distanceKm.toFixed(1)} km`;
}

export function StoreCard({
  store,
  matchingCount,
  onSelect,
  actionLabel = "Shop store",
}: StoreCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full rounded-lg border border-gray-200 bg-white p-4 text-left transition hover:border-green-300 hover:shadow-sm sm:px-5"
    >
      <div className="flex items-start gap-4">
        <Image
          src={store.logo}
          alt={store.name}
          width={64}
          height={64}
          unoptimized
          className="h-16 w-16 rounded-lg object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="truncate text-lg font-semibold text-[#1C1C1C]">
                {store.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                {store.address}
              </p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="text-sm font-semibold text-[#1C1C1C]">
                {formatDistance(store.distanceKm)}
              </p>
              <p className="text-[11px] text-gray-500">{store.eta}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-2 font-medium text-[#0C831F]">
              <Star className="h-4 w-4" />
              {store.rating.toFixed(1)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-50 px-3 py-2 text-gray-700">
              <Clock className="h-4 w-4" />
              {store.openNow ? "Open now" : "Closed"}
            </span>
            {matchingCount !== undefined && (
              <span className="rounded-full bg-[#F7FFF9] px-3 py-2 text-gray-700">
                {matchingCount} items
              </span>
            )}
            <span className="rounded-full bg-[#F8F8F8] px-3 py-2 text-gray-700">
              {actionLabel}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
