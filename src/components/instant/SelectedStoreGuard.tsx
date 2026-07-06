"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocationStore } from "@/stores/useLocationStore";

type SelectedStoreGuardProps = {
  type: "category" | "product";
  id: string;
  children: React.ReactNode;
};

export default function SelectedStoreGuard({
  type,
  id,
  children,
}: SelectedStoreGuardProps) {
  const selectedStore = useLocationStore((state) => state.selectedStore);
  const router = useRouter();
  const pathname = usePathname();
  const searchString = typeof window !== "undefined" ? window.location.search.slice(1) : "";

  useEffect(() => {
    if (selectedStore === null) {
      const redirectPath = `${pathname}${searchString ? `?${searchString}` : ""}`;
      const target = `/instant/nearby-stores?type=${type}&id=${encodeURIComponent(
        id
      )}&redirect=${encodeURIComponent(redirectPath)}`;
      router.replace(target);
    }
  }, [selectedStore, type, id, pathname, searchString, router]);

  if (selectedStore === null) {
    return null;
  }

  return <>{children}</>;
}
