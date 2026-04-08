import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { DailyReport, TopItem, ItemSalesReport } from "../../types/models";

interface ReportsState {
  dailyReport: DailyReport | null;
  topItems: TopItem[];
  itemSalesReport: ItemSalesReport[];
  isLoading: boolean;
  error?: string;
}

const initialState: ReportsState = {
  dailyReport: null,
  topItems: [],
  itemSalesReport: [],
  isLoading: false,
};

const reportsSlice = createSlice({
  name: "reports",
  initialState,
  reducers: {
    setDailyReport(state, action: PayloadAction<DailyReport>) {
      state.dailyReport = action.payload;
    },
    setTopItems(state, action: PayloadAction<TopItem[]>) {
      state.topItems = action.payload;
    },
    setItemSalesReport(state, action: PayloadAction<ItemSalesReport[]>) {
      state.itemSalesReport = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | undefined>) {
      state.error = action.payload;
    },
  },
});

export const {
  setDailyReport,
  setTopItems,
  setItemSalesReport,
  setLoading,
  setError,
} = reportsSlice.actions;

export default reportsSlice.reducer;
