import { create } from "zustand";
import type { Cart } from "@/types/cart";

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  itemCount: number;
  setCart: (cart: Cart | null) => void;
  setLoading: (value: boolean) => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,
  itemCount: 0,
  setCart: (cart) => set({ cart, itemCount: cart?.itemCount ?? 0 }),
  setLoading: (isLoading) => set({ isLoading }),
}));
