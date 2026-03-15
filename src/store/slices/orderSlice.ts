import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import type { CartItem } from "./cartSlice";

type OrderRecord = {
  number: string;
  date: string;
  items: CartItem[];
  subtotal: number;
};

type OrderState = {
  orders: OrderRecord[];
};

const initialState: OrderState = {
  orders: [],
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<OrderRecord>) => {
      state.orders.push(action.payload);
    },
  },
});

export const { addOrder } = orderSlice.actions;

export const selectOrders = (state: RootState) => state.order.orders;

export default orderSlice.reducer;
