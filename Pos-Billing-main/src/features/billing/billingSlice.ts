import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { BillItemInput, Bill } from "../../types/models";

interface BillingState {
  currentItems: BillItemInput[];
  isLoading: boolean;
  lastBill: Bill | null;
  error?: string;
  taxPercentage: number;
  discountAmount: number;
}

const initialState: BillingState = {
  currentItems: [],
  isLoading: false,
  lastBill: null,
  taxPercentage: 5,
  discountAmount: 0,
};

const billingSlice = createSlice({
  name: "billing",
  initialState,
  reducers: {
    addItemToBill(state, action: PayloadAction<BillItemInput>) {
      const existingItem = state.currentItems.find(
        (item) => item.menuItemId === action.payload.menuItemId
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.currentItems.push(action.payload);
      }
    },
    updateItemQuantity(
      state,
      action: PayloadAction<{ menuItemId: number; quantity: number }>
    ) {
      const item = state.currentItems.find(
        (item) => item.menuItemId === action.payload.menuItemId
      );
      if (item) {
        if (action.payload.quantity <= 0) {
          state.currentItems = state.currentItems.filter(
            (item) => item.menuItemId !== action.payload.menuItemId
          );
        } else {
          item.quantity = action.payload.quantity;
        }
      }
    },
    removeItemFromBill(state, action: PayloadAction<number>) {
      state.currentItems = state.currentItems.filter(
        (item) => item.menuItemId !== action.payload
      );
    },
    clearCurrentBill(state) {
      state.currentItems = [];
      state.discountAmount = 0;
      state.taxPercentage = 5;
    },
    setTaxPercentage(state, action: PayloadAction<number>) {
      state.taxPercentage = action.payload;
    },
    setDiscountAmount(state, action: PayloadAction<number>) {
      state.discountAmount = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | undefined>) {
      state.error = action.payload;
    },
    setLastBill(state, action: PayloadAction<Bill>) {
      state.lastBill = action.payload;
    },
  },
});

export const {
  addItemToBill,
  updateItemQuantity,
  removeItemFromBill,
  clearCurrentBill,
  setTaxPercentage,
  setDiscountAmount,
  setLoading,
  setError,
  setLastBill,
} = billingSlice.actions;

export default billingSlice.reducer;
