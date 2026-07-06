import { INSTANT_PRODUCTS } from "@/data/instant-products";
import { STORE_INVENTORY } from "@/data/instant-stores";
import type { Product } from "@/types/product";

function getInventoryEntry(storeId: string, productId: string) {
  return (STORE_INVENTORY[storeId] ?? []).find((entry) => entry.productId === productId);
}

function applyStorePricing(product: Product, storeId: string) {
  const entry = getInventoryEntry(storeId, product.id);
  if (!entry) {
    return product;
  }

  return {
    ...product,
    price: entry.price,
    inStock: entry.stock > 0,
  } satisfies Product;
}

export const inventoryService = {
  async getStoreInventory(storeId: string) {
    const inventoryEntries = STORE_INVENTORY[storeId] ?? [];
    const products = INSTANT_PRODUCTS.filter((product) =>
      inventoryEntries.some((entry) => entry.productId === product.id)
    );

    return Promise.resolve(products.map((product) => applyStorePricing(product, storeId)));
  },

  async getStoreProduct(storeId: string, productId: string) {
    const entry = getInventoryEntry(storeId, productId);
    if (!entry) {
      return Promise.resolve(null);
    }

    const product = INSTANT_PRODUCTS.find((item) => item.id === productId);
    return Promise.resolve(product ? applyStorePricing(product, storeId) : null);
  },

  async getStoreProductsByCategory(storeId: string, categoryId: string) {
    const inventoryEntries = STORE_INVENTORY[storeId] ?? [];
    const products = INSTANT_PRODUCTS.filter(
      (product) =>
        product.category.id === categoryId &&
        inventoryEntries.some((entry) => entry.productId === product.id)
    );

    return Promise.resolve(products.map((product) => applyStorePricing(product, storeId)));
  },

  async getMatchingCountForCategory(storeId: string, categoryId: string) {
    const inventoryEntries = STORE_INVENTORY[storeId] ?? [];
    return Promise.resolve(
      INSTANT_PRODUCTS.filter(
        (product) =>
          product.category.id === categoryId &&
          inventoryEntries.some((entry) => entry.productId === product.id)
      ).length
    );
  },

  async getMatchingCountForProduct(storeId: string, productId: string) {
    const entry = getInventoryEntry(storeId, productId);
    return Promise.resolve(entry ? 1 : 0);
  },
};
