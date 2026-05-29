export interface Tenant {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  position: number;
  products: Product[];
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  available: boolean;
  categoryId: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  note?: string;
}

export interface Order {
  tenantId: string;
  table?: string;
  items: {
    productId: string;
    quantity: number;
    note?: string;
  }[];
}
