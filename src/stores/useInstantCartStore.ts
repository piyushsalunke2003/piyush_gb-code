import { create } from "zustand";
import type { Product } from "@/types/product";

export type InstantCartItem = {
  product: Product;
  quantity: number;
};

export type InstantStoreCart = {
  storeId: string;
  storeName: string;
  items: InstantCartItem[];
  updatedAt: number;
};

export type InstantCartSummary = InstantStoreCart & {
  itemCount: number;
  total: number;
};

type InstantCartState = {
  cartsByStore: Record<string, InstantStoreCart>;
  toastMessage: string | null;
  addItem: (
    storeId: string,
    storeName: string,
    product: Product,
    quantity?: number
  ) => void;
  updateQuantity: (storeId: string, productId: string, quantity: number) => void;
  removeItem: (storeId: string, productId: string) => void;
  clearCart: (storeId: string) => void;
  getCartForStore: (storeId: string) => InstantCartSummary;
  getActiveStoreCarts: () => InstantCartSummary[];
  clearToast: () => void;
};

const emptyCart = (storeId: string): InstantCartSummary => ({
  storeId,
  storeName: "",
  items: [],
  updatedAt: 0,
  itemCount: 0,
  total: 0,
});

export function summarizeCart(cart: InstantStoreCart): InstantCartSummary {
  return {
    ...cart,
    itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0),
    total: cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    ),
  };
}

export const useInstantCartStore = create<InstantCartState>((set, get) => ({
  cartsByStore: {},
  toastMessage: null,

  addItem: (storeId, storeName, product, quantity = 1) => {
    const cart = get().cartsByStore[storeId] ?? {
      storeId,
      storeName,
      items: [],
      updatedAt: 0,
    };
    const existing = cart.items.find((i) => i.product.id === product.id);
    const nextItems = existing
      ? cart.items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      : [...cart.items, { product, quantity }];

    set({
      cartsByStore: {
        ...get().cartsByStore,
        [storeId]: {
          ...cart,
          storeName,
          items: nextItems,
          updatedAt: Date.now(),
        },
      },
      toastMessage: existing
        ? `${product.name} - quantity updated`
        : `${product.name} added to cart`,
    });
  },

  updateQuantity: (storeId, productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(storeId, productId);
      return;
    }

    const cart = get().cartsByStore[storeId];
    if (!cart) return;

    set({
      cartsByStore: {
        ...get().cartsByStore,
        [storeId]: {
          ...cart,
          items: cart.items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
          updatedAt: Date.now(),
        },
      },
    });
  },

  removeItem: (storeId, productId) => {
    const cart = get().cartsByStore[storeId];
    const item = cart?.items.find((i) => i.product.id === productId);
    if (!cart) return;

    const nextItems = cart.items.filter((i) => i.product.id !== productId);
    const nextCarts = { ...get().cartsByStore };

    if (nextItems.length === 0) {
      delete nextCarts[storeId];
    } else {
      nextCarts[storeId] = {
        ...cart,
        items: nextItems,
        updatedAt: Date.now(),
      };
    }

    set({
      cartsByStore: nextCarts,
      toastMessage: item ? `${item.product.name} removed from cart` : null,
    });
  },

  clearCart: (storeId) => {
    const nextCarts = { ...get().cartsByStore };
    delete nextCarts[storeId];
    set({ cartsByStore: nextCarts, toastMessage: null });
  },

  getCartForStore: (storeId) => {
    const cart = get().cartsByStore[storeId];
    return cart ? summarizeCart(cart) : emptyCart(storeId);
  },

  getActiveStoreCarts: () =>
    Object.values(get().cartsByStore)
      .filter((cart) => cart.items.length > 0)
      .map(summarizeCart)
      .sort((a, b) => b.updatedAt - a.updatedAt),

  clearToast: () => set({ toastMessage: null }),
}));
