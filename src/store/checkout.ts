import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CheckoutState {
  formData: {
    customerName: string;
    phone: string;
    email: string;
    address: string;
    notes: string;
  };
  cardData: {
    number: string;
    expiration: string;
    cvv: string;
  };
  paymentMethod: 'card' | 'paypal' | 'apple' | 'bank';
  errors: Record<string, string>;
}

const initialState: CheckoutState = {
  formData: { customerName: '', phone: '', email: '', address: '', notes: '' },
  cardData: { number: '', expiration: '', cvv: '' },
  paymentMethod: 'card',
  errors: {},
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    updateFormData: (state, action: PayloadAction<Partial<CheckoutState['formData']>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    updateCardData: (state, action: PayloadAction<Partial<CheckoutState['cardData']>>) => {
      state.cardData = { ...state.cardData, ...action.payload };
    },
    setPaymentMethod: (state, action: PayloadAction<CheckoutState['paymentMethod']>) => {
      state.paymentMethod = action.payload;
    },
    setErrors: (state, action: PayloadAction<Record<string, string>>) => {
      state.errors = action.payload;
    }
  },
});

export const { updateFormData, updateCardData, setPaymentMethod, setErrors } = checkoutSlice.actions;
export default checkoutSlice.reducer;