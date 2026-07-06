import type { Product } from "@/types/product";
import { getCollectionHref, getInstantProductHref } from "@/data/instant-products";

export function getNearbyStoresHrefForCategory(categoryId: string) {
  const redirect = getCollectionHref(categoryId);
  return `/instant/nearby-stores?type=category&id=${encodeURIComponent(categoryId)}&redirect=${encodeURIComponent(redirect)}`;
}

export function getNearbyStoresHrefForProduct(product: Product) {
  const redirect = getInstantProductHref(product);
  return `/instant/nearby-stores?type=product&id=${encodeURIComponent(product.id)}&redirect=${encodeURIComponent(redirect)}`;
}

export function getNearbyStoresHrefForProductId(productId: string) {
  const redirect = getInstantProductHref({
    id: productId,
    productIdentifier: productId,
    name: "",
    slug: "",
    description: "",
    price: 0,
    currency: "INR",
    images: [""],
    category: { id: "", name: "" },
    rating: 0,
    reviewCount: 0,
    inStock: true,
    seller: { id: "", name: "" },
  } as Product);
  return `/instant/nearby-stores?type=product&id=${encodeURIComponent(productId)}&redirect=${encodeURIComponent(redirect)}`;
}

export function getInstantStoreHref(storeId: string) {
  return `/instant/store/${encodeURIComponent(storeId)}`;
}
