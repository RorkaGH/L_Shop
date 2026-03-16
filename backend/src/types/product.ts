export type ProductId = string;

export interface Product {
  id: ProductId;
  title: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
  imageUrl?: string;
}

