export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

export type PaginatedResponse<T> = {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type ApiError = {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
};

export type SortOrder = "asc" | "desc";

export type SearchResult = {
  id: string;
  title: string;
  category: string;
  type: "product" | "service" | "restaurant";
  image?: string;
  price?: number;
  currency?: string;
};

export type SearchResponse = {
  results: SearchResult[];
  total: number;
  took: number;
};

export type PaginationParams = {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: SortOrder;
};
