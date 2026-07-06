import type { Product } from "./product";

export type CartItem = {
  id: string;
  product: Product;
  quantity: number;
  price: number;
};

export type Cart = {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  itemCount: number;
};

export type AddToCartPayload = {
  productId: string;
  quantity: number;
};

export type UpdateCartPayload = {
  quantity: number;
};
