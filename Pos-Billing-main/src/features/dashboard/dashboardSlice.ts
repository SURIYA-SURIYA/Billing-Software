import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { DailyReport, TopItem } from "../../types/models";

interface DashboardState {
  dailyReport: DailyReport | null;
  topItems: TopItem[];
  isLoading: boolean;
  error?: string;
}

const initialState: DashboardState = {
  dailyReport: null,
  topItems: [],
  isLoading: false,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setDailyReport(state, action: PayloadAction<DailyReport>) {
      state.dailyReport = action.payload;
    },
    setTopItems(state, action: PayloadAction<TopItem[]>) {
      state.topItems = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | undefined>) {
      state.error = action.payload;
    },
  },
});

export const { setDailyReport, setTopItems, setLoading, setError } =
  dashboardSlice.actions;

export default dashboardSlice.reducer;
