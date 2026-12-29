export type ProductStatus = "active" | "draft" | "archived";
export type PaymentStatus = "pending" | "paid" | "failed";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
  description?: string;
  status: ProductStatus;
  rating?: number;
  brand?: string;
}