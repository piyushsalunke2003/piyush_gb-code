import { apiClient } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { ApiResponse } from "@/types/api";
import type { User, Address } from "@/types/user";
import type { Product } from "@/types/product";

export const userService = {
  getProfile: () =>
    apiClient.get<ApiResponse<User>>(ENDPOINTS.USER.PROFILE),

  updateProfile: (payload: Partial<Pick<User, "name" | "email" | "phone" | "avatar">>) =>
    apiClient.patch<ApiResponse<User>>(ENDPOINTS.USER.UPDATE_PROFILE, payload),

  getAddresses: () =>
    apiClient.get<ApiResponse<Address[]>>(ENDPOINTS.USER.ADDRESSES),

  addAddress: (payload: Omit<Address, "id">) =>
    apiClient.post<ApiResponse<Address>>(ENDPOINTS.USER.ADD_ADDRESS, payload),

  updateAddress: (id: string, payload: Partial<Address>) =>
    apiClient.patch<ApiResponse<Address>>(ENDPOINTS.USER.UPDATE_ADDRESS(id), payload),

  deleteAddress: (id: string) =>
    apiClient.delete<ApiResponse<null>>(ENDPOINTS.USER.DELETE_ADDRESS(id)),

  getWishlist: () =>
    apiClient.get<ApiResponse<Product[]>>(ENDPOINTS.USER.WISHLIST),

  toggleWishlist: (productId: string) =>
    apiClient.post<ApiResponse<{ wishlisted: boolean }>>(
      ENDPOINTS.USER.TOGGLE_WISHLIST(productId)
    ),
};
