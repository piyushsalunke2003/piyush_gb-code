"use client";

import { useEffect } from "react";
import InstantHeader from "@/components/instant/InstantHeader";
import InstantFooter from "@/components/instant/InstantFooter";
import { useLocationStore } from "@/stores/useLocationStore";

export default function InstantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { latitude, longitude, permission, fetchLocation } = useLocationStore();

  useEffect(() => {
    if (latitude === undefined || longitude === undefined) {
      fetchLocation();
    }
  }, [fetchLocation, latitude, longitude]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <InstantHeader />
      <main className="flex-1">{children}</main>
      <InstantFooter />
    </div>
  );
}
