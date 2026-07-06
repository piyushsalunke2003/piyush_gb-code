import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services/product.service";
import type { PaginationParams } from "@/types/api";
import type { ProductFilters } from "@/types/product";

export function useProducts(params?: PaginationParams & ProductFilters) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: async () => {
      const { data } = await productService.getProducts(params);
      return data;
    },
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data } = await productService.getProduct(id);
      return data.data;
    },
    enabled: !!id,
  });
}

export function useProductSearch(query: string, params?: PaginationParams) {
  return useQuery({
    queryKey: ["productSearch", query, params],
    queryFn: async () => {
      const { data } = await productService.searchProducts(query, params);
      return data;
    },
    enabled: query.length > 1,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await productService.getCategories();
      return data.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}
