import { apiClient } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type { Product, Category, ProductFilters, Review } from "@/types/product";

export const productService = {
  getProducts: (params?: PaginationParams & ProductFilters) =>
    apiClient.get<PaginatedResponse<Product>>(ENDPOINTS.PRODUCTS.LIST, { params }),

  getProduct: (id: string) =>
    apiClient.get<ApiResponse<Product>>(ENDPOINTS.PRODUCTS.DETAIL(id)),

  searchProducts: (query: string, params?: PaginationParams) =>
    apiClient.get<PaginatedResponse<Product>>(ENDPOINTS.PRODUCTS.SEARCH, {
      params: { q: query, ...params },
    }),

  getCategories: () =>
    apiClient.get<ApiResponse<Category[]>>(ENDPOINTS.PRODUCTS.CATEGORIES),

  getReviews: (productId: string, params?: PaginationParams) =>
    apiClient.get<PaginatedResponse<Review>>(
      `${ENDPOINTS.PRODUCTS.DETAIL(productId)}/reviews`,
      { params }
    ),
};
