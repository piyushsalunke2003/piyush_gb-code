import { apiClient } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { ApiResponse } from "@/types/api";
import type { Cart, AddToCartPayload, UpdateCartPayload } from "@/types/cart";

export const cartService = {
  getCart: () =>
    apiClient.get<ApiResponse<Cart>>(ENDPOINTS.CART.GET),

  addItem: (payload: AddToCartPayload) =>
    apiClient.post<ApiResponse<Cart>>(ENDPOINTS.CART.ADD, payload),

  updateItem: (itemId: string, payload: UpdateCartPayload) =>
    apiClient.patch<ApiResponse<Cart>>(ENDPOINTS.CART.UPDATE(itemId), payload),

  removeItem: (itemId: string) =>
    apiClient.delete<ApiResponse<Cart>>(ENDPOINTS.CART.REMOVE(itemId)),

  clearCart: () =>
    apiClient.delete<ApiResponse<null>>(ENDPOINTS.CART.CLEAR),
};
