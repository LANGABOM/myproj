export type Category = "Lighting" | "Furniture" | "Objects" | "Textiles";

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  color: string;
  badge?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface DemoUser {
  name: string;
  email: string;
}
