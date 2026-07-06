"use client";

import { useEffect } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useInstantCartStore } from "@/stores/useInstantCartStore";

export default function CartToast() {
  const toastMessage = useInstantCartStore((s) => s.toastMessage);
  const clearToast = useInstantCartStore((s) => s.clearToast);
  const totalItems = useInstantCartStore((s) =>
    s
      .getActiveStoreCarts()
      .reduce((sum, cart) => sum + cart.itemCount, 0)
  );

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(clearToast, 2500);
    return () => clearTimeout(timer);
  }, [toastMessage, clearToast]);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 60, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="flex items-center gap-3 bg-[#1C1C1C] text-white pl-3 pr-4 py-2.5 rounded-xl shadow-xl">
            <div className="w-7 h-7 rounded-full bg-[#0C831F] flex items-center justify-center flex-shrink-0">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[13px] font-medium leading-tight">
                {toastMessage}
              </p>
              <p className="text-[11px] text-gray-400">
                {totalItems} item{totalItems !== 1 ? "s" : ""} in cart
              </p>
            </div>
            <div className="w-px h-6 bg-gray-700 mx-1" />
            <ShoppingCart className="w-4 h-4 text-[#F8CB46]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
