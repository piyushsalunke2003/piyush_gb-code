import type { Address } from "./user";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentMethod = "upi" | "card" | "netbanking" | "cod" | "wallet";

export type OrderItem = {
  id: string;
  productId: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  items: OrderItem[];
  status: OrderStatus;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  deliveryAddress: Address;
  paymentMethod: PaymentMethod;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  trackingId?: string;
};

export type CreateOrderPayload = {
  addressId: string;
  paymentMethod: PaymentMethod;
  couponCode?: string;
};
