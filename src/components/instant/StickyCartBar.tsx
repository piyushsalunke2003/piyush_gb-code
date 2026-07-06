"use client";

import { ShoppingCart, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  summarizeCart,
  useInstantCartStore,
} from "@/stores/useInstantCartStore";

export default function StickyCartBar() {
  const cartsByStore = useInstantCartStore((s) => s.cartsByStore);
  const activeStoreCarts = Object.values(cartsByStore)
    .filter((cart) => cart.items.length > 0)
    .map(summarizeCart);
  const totalItems = activeStoreCarts.reduce(
    (sum, cart) => sum + cart.itemCount,
    0
  );
  const totalPrice = activeStoreCarts.reduce(
    (sum, cart) => sum + cart.total,
    0
  );

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="fixed bottom-0 left-0 right-0 z-40"
        >
          <div className="bg-[#0C831F] shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
            <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3 text-white">
                <div className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 bg-[#F8CB46] text-[#1C1C1C] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                </div>
                <div>
                  <p className="text-[13px] font-bold">
                    {totalItems} item{totalItems > 1 ? "s" : ""} · ₹{totalPrice.toLocaleString("en-IN")}
                  </p>
                  <p className="text-[11px] text-green-200">
                    Extra charges may apply
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("instant-cart:open"))}
                className="flex items-center gap-1.5 bg-white text-[#0C831F] font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-green-50 transition-colors"
              >
                View Cart
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
