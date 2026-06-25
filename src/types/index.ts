export interface TileProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  color: string; // Для визуализации в палитре
}

export interface CartItemType {
  product: TileProduct;
  quantity: number;
}

export interface CartState {
  items: CartItemType[];
  subtotal: number;
  shipping: number;
  grandTotal: number;
}

export interface DesignState {
  selectedTileId: string | null;
  grid: (string | null)[][]; // Матрица 7x7, хранит id плиток
}