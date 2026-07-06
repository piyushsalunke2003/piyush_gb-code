"use client";

import { Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useInstantCartStore } from "@/stores/useInstantCartStore";
import { useLocationStore } from "@/stores/useLocationStore";
import { inventoryService } from "@/services/inventory.service";
import type { Product } from "@/types/product";

type AddToCartButtonProps = {
  product: Product;
  storeId: string;
  storeName: string;
};

export default function AddToCartButton({
  product,
  storeId,
  storeName,
}: AddToCartButtonProps) {
  const qty = useInstantCartStore(
    (s) =>
      s.cartsByStore[storeId]?.items.find((i) => i.product.id === product.id)
        ?.quantity ?? 0
  );
  const addItem = useInstantCartStore((s) => s.addItem);
  const updateQuantity = useInstantCartStore((s) => s.updateQuantity);
  const removeItem = useInstantCartStore((s) => s.removeItem);

  const handleAdd = async () => {
    const storeProduct = await inventoryService.getStoreProduct(storeId, product.id);

    addItem(storeId, storeName, storeProduct ?? product);
  };

  if (!product.inStock) {
    return (
      <button
        disabled
        className="w-full py-2 text-[12px] font-semibold text-gray-400 bg-gray-100 rounded-lg cursor-not-allowed"
      >
        Out of Stock
      </button>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {qty === 0 ? (
        <motion.button
          key="add"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.12 }}
          onClick={() => void handleAdd()}
          className="w-full py-[7px] text-[13px] font-bold text-[#0C831F] bg-[#F7FFF9] border border-[#0C831F] rounded-lg hover:bg-[#e8f5e9] active:scale-[0.97] transition-colors cursor-pointer"
        >
          ADD
        </motion.button>
      ) : (
        <motion.div
          key="counter"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="flex items-stretch rounded-lg overflow-hidden border border-[#0C831F]"
        >
          <button
            onClick={() =>
              qty === 1
                ? removeItem(storeId, product.id)
                : updateQuantity(storeId, product.id, qty - 1)
            }
            className="w-9 flex items-center justify-center bg-[#0C831F] text-white hover:bg-[#0a7119] transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="flex-1 flex items-center justify-center text-[13px] font-bold text-[#0C831F] bg-[#F7FFF9] py-[6px]">
            {qty}
          </span>
          <button
            onClick={() => updateQuantity(storeId, product.id, qty + 1)}
            className="w-9 flex items-center justify-center bg-[#0C831F] text-white hover:bg-[#0a7119] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SelectedStoreAddToCartButton({ product }: { product: Product }) {
  const selectedStore = useLocationStore((s) => s.selectedStore);

  if (!selectedStore) return null;

  return (
    <AddToCartButton
      product={product}
      storeId={selectedStore.id}
      storeName={selectedStore.name}
    />
  );
}
