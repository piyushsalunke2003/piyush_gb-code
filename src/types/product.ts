export type Product = {
  id: string;
  productIdentifier?: string | number;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  currency: string;
  images: string[];
  category: Category;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  seller: { id: string; name: string };
  tags?: string[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  collectionUuid?: string;
  image?: string;
  parentId?: string;
};

export type ProductFilters = {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  sortBy?: "price" | "rating" | "newest" | "popular";
  sortOrder?: "asc" | "desc";
};

export type Review = {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
};
