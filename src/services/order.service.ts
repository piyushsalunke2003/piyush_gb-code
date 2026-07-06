import { apiClient } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types/api";
import type { Order, CreateOrderPayload } from "@/types/order";

export const orderService = {
  getOrders: (params?: PaginationParams) =>
    apiClient.get<PaginatedResponse<Order>>(ENDPOINTS.ORDERS.LIST, { params }),

  getOrder: (id: string) =>
    apiClient.get<ApiResponse<Order>>(ENDPOINTS.ORDERS.DETAIL(id)),

  createOrder: (payload: CreateOrderPayload) =>
    apiClient.post<ApiResponse<Order>>(ENDPOINTS.ORDERS.CREATE, payload),

  cancelOrder: (id: string) =>
    apiClient.post<ApiResponse<Order>>(ENDPOINTS.ORDERS.CANCEL(id)),
};
