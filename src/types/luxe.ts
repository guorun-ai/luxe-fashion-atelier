export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  isLimited?: boolean;
}

export interface Hotspot {
  id: string;
  top: string;
  left: string;
  label: string;
  productName: string;
  price: string;
  type: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}
