"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  summarizeCart,
  useInstantCartStore,
} from "@/stores/useInstantCartStore";
import type { InstantCartItem } from "@/stores/useInstantCartStore";

type InstantCartDrawerProps = {
  open: boolean;
  onClose: () => void;
  storeId?: string;
};

const DELIVERY_FEE = 0;

function getHandlingCharge(totalItems: number, itemTotal: number) {
  if (totalItems === 0) return 0;
  if (itemTotal >= 500) return 9;
  if (itemTotal >= 200) return 6;
  return 4;
}

function formatAmount(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function getInstantBill(items: InstantCartItem[]) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemTotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const handlingCharge = getHandlingCharge(totalItems, itemTotal);

  return {
    totalItems,
    itemTotal,
    deliveryFee: DELIVERY_FEE,
    handlingCharge,
    grandTotal: itemTotal + DELIVERY_FEE + handlingCharge,
  };
}

export default function InstantCartDrawer({
  open,
  onClose,
  storeId,
}: InstantCartDrawerProps) {
  const cartsByStore = useInstantCartStore((s) => s.cartsByStore);
  const activeStoreCarts = useMemo(
    () =>
      Object.values(cartsByStore)
        .filter((cart) => cart.items.length > 0)
        .map(summarizeCart)
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [cartsByStore]
  );
  const scopedCart = useMemo(
    () =>
      storeId && cartsByStore[storeId]
        ? summarizeCart(cartsByStore[storeId])
        : null,
    [cartsByStore, storeId]
  );
  const updateQuantity = useInstantCartStore((s) => s.updateQuantity);
  const removeItem = useInstantCartStore((s) => s.removeItem);
  const displayCart =
    scopedCart ??
    (activeStoreCarts.length === 1 ? activeStoreCarts[0] : null);
  const showStoreList = !storeId && activeStoreCarts.length > 1;
  const items = displayCart?.items ?? [];
  const bill = getInstantBill(items);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.button
            type="button"
            aria-label="Close cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[430px] flex-col bg-[#F5F5F5] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4">
              <div>
                <h2 className="text-[18px] font-bold text-[#1C1C1C]">
                  My Cart
                </h2>
                {bill.totalItems > 0 && (
                  <p className="text-[12px] font-medium text-gray-500">
                    {bill.totalItems} item{bill.totalItems === 1 ? "" : "s"} ·{" "}
                    10 min delivery
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100"
              >
                <X className="h-5 w-5 text-[#1C1C1C]" />
              </button>
            </div>

            {showStoreList ? (
              <div className="flex-1 overflow-y-auto px-3 py-3">
                <div className="space-y-2">
                  {activeStoreCarts.map((cart) => (
                    <Link
                      key={cart.storeId}
                      href={`/instant/checkout?storeId=${encodeURIComponent(cart.storeId)}`}
                      onClick={onClose}
                      className="flex items-center justify-between gap-3 rounded-lg bg-white p-4 hover:bg-green-50"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-bold text-[#1C1C1C]">
                          {cart.storeName}
                        </p>
                        <p className="mt-1 text-[12px] text-gray-500">
                          {cart.itemCount} item
                          {cart.itemCount === 1 ? "" : "s"} in cart
                        </p>
                      </div>
                      <div className="flex flex-shrink-0 items-center gap-2 text-right">
                        <span className="text-[13px] font-bold text-[#1C1C1C]">
                          {formatAmount(cart.total)}
                        </span>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : items.length === 0 || !displayCart ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
                  <ShoppingBag className="h-9 w-9 text-[#0C831F]" />
                </div>
                <h3 className="text-[18px] font-bold text-[#1C1C1C]">
                  Your cart is empty
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Add groceries and daily essentials to see them here.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 rounded-lg bg-[#0C831F] px-6 py-3 text-sm font-bold text-white hover:bg-[#0a7119]"
                >
                  Start shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-3 py-3">
                  <div className="mb-3 rounded-lg bg-white p-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-50">
                        <Clock className="h-4 w-4 text-[#0C831F]" />
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-[#1C1C1C]">
                          Delivery in 10 minutes
                        </p>
                        <p className="text-[12px] text-gray-500">
                          Shipment of {bill.totalItems} item
                          {bill.totalItems === 1 ? "" : "s"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-white">
                    {items.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="flex gap-3 border-b border-gray-100 p-3 last:border-b-0"
                      >
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F8F8F8]">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#1C1C1C]">
                            {product.name}
                          </p>
                          <p className="mt-1 text-[12px] text-gray-500">
                            {product.description}
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div>
                              <p className="text-[13px] font-bold text-[#1C1C1C]">
                                {formatAmount(product.price * quantity)}
                              </p>
                              {quantity > 1 && (
                                <p className="text-[11px] text-gray-400">
                                  {formatAmount(product.price)} each
                                </p>
                              )}
                            </div>
                            <div className="flex items-center overflow-hidden rounded-lg border border-[#0C831F]">
                              <button
                                type="button"
                                onClick={() =>
                                  quantity === 1
                                    ? removeItem(displayCart.storeId, product.id)
                                    : updateQuantity(
                                        displayCart.storeId,
                                        product.id,
                                        quantity - 1
                                      )
                                }
                                className="flex h-8 w-8 items-center justify-center bg-[#0C831F] text-white"
                              >
                                {quantity === 1 ? (
                                  <Trash2 className="h-3.5 w-3.5" />
                                ) : (
                                  <Minus className="h-3.5 w-3.5" />
                                )}
                              </button>
                              <span className="flex h-8 min-w-8 items-center justify-center bg-[#F7FFF9] px-2 text-[13px] font-bold text-[#0C831F]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    displayCart.storeId,
                                    product.id,
                                    quantity + 1
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center bg-[#0C831F] text-white"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-lg bg-white p-4">
                    <h3 className="mb-3 text-[15px] font-bold text-[#1C1C1C]">
                      Bill details
                    </h3>
                    <div className="space-y-2 text-[13px]">
                      <div className="flex justify-between text-gray-600">
                        <span>Items total</span>
                        <span>{formatAmount(bill.itemTotal)}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Delivery fee</span>
                        <span className="font-semibold text-[#0C831F]">
                          FREE
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Handling charge</span>
                        <span>{formatAmount(bill.handlingCharge)}</span>
                      </div>
                    </div>
                    <div className="mt-3 border-t border-gray-100 pt-3">
                      <div className="flex justify-between text-[15px] font-bold text-[#1C1C1C]">
                        <span>Grand total</span>
                        <span>{formatAmount(bill.grandTotal)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 bg-white p-3">
                  <Link
                    href={`/instant/checkout?storeId=${encodeURIComponent(displayCart.storeId)}`}
                    onClick={onClose}
                    className="flex w-full items-center justify-between rounded-lg bg-[#0C831F] px-4 py-3 text-white hover:bg-[#0a7119]"
                  >
                    <span>
                      <span className="block text-[11px] font-semibold text-green-100">
                        {formatAmount(bill.grandTotal)}
                      </span>
                      <span className="block text-[14px] font-bold">
                        Proceed to checkout
                      </span>
                    </span>
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
