import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import type { CartItem } from "./cartSlice";

export type ShippingData = {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

export type Order = {
  number: string;
  items: CartItem[];
  subtotal: number;
  shipping: ShippingData;
  paymentLast4: string;
};

type CheckoutState = {
  order: Order | null;
};

const initialState: CheckoutState = {
  order: null,
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    placeOrder: (state, action: PayloadAction<Order>) => {
      state.order = action.payload;
    },
    resetCheckout: (state) => {
      state.order = null;
    },
  },
});

export const { placeOrder, resetCheckout } = checkoutSlice.actions;

export const selectOrder = (state: RootState) => state.checkout.order;

export default checkoutSlice.reducer;
