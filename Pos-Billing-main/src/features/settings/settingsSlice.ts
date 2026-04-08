import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Shop, PrinterSetting } from "../../types/models";

interface SettingsState {
  shop: Shop | null;
  printer: PrinterSetting | null;
  isLoading: boolean;
  error?: string;
}

const initialState: SettingsState = {
  shop: null,
  printer: null,
  isLoading: false,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setShop(state, action: PayloadAction<Shop>) {
      state.shop = action.payload;
    },
    setPrinter(state, action: PayloadAction<PrinterSetting>) {
      state.printer = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | undefined>) {
      state.error = action.payload;
    },
  },
});

export const { setShop, setPrinter, setLoading, setError } = settingsSlice.actions;

export default settingsSlice.reducer;
