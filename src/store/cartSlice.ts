import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartState, CartItemType, TileProduct } from '../types';

const initialState: CartState = {
  items: [],
  subtotal: 0,
  shipping: 25,
  grandTotal: 25,
};

const recalculateTotals = (state: CartState) => {
  state.subtotal = state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  state.shipping = state.subtotal > 500 || state.subtotal === 0 ? 0 : 25;
  state.grandTotal = state.subtotal + state.shipping;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setInitialCart: (state, action: PayloadAction<CartItemType[]>) => {
      state.items = action.payload;
      recalculateTotals(state);
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find(i => i.product.id === action.payload.id);
      if (item && action.payload.quantity > 0) {
        item.quantity = action.payload.quantity;
      }
      recalculateTotals(state);
    },
    addItem: (state, action: PayloadAction<CartItemType>) => {
      state.items.push(action.payload);
      recalculateTotals(state);      
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(i => i.product.id !== action.payload);
      recalculateTotals(state);
    },
  },
});

export const { setInitialCart, updateQuantity, addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;