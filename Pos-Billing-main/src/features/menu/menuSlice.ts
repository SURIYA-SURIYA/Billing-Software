import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { MenuItem, Category } from "../../types/models";

interface MenuState {
  categories: Category[];
  items: MenuItem[];
  isLoading: boolean;
  error?: string;
  selectedCategoryId: number | null;
}

const initialState: MenuState = {
  categories: [],
  items: [],
  isLoading: false,
  selectedCategoryId: null,
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setCategories(state, action: PayloadAction<Category[]>) {
      state.categories = action.payload;
    },
    setMenuItems(state, action: PayloadAction<MenuItem[]>) {
      state.items = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | undefined>) {
      state.error = action.payload;
    },
    setSelectedCategoryId(state, action: PayloadAction<number | null>) {
      state.selectedCategoryId = action.payload;
    },
    addCategory(state, action: PayloadAction<Category>) {
      state.categories.push(action.payload);
    },
    updateCategory(state, action: PayloadAction<Category>) {
      const index = state.categories.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.categories[index] = action.payload;
      }
    },
    addMenuItem(state, action: PayloadAction<MenuItem>) {
      state.items.push(action.payload);
    },
    updateMenuItem(state, action: PayloadAction<MenuItem>) {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
  },
});

export const {
  setCategories,
  setMenuItems,
  setLoading,
  setError,
  setSelectedCategoryId,
  addCategory,
  updateCategory,
  addMenuItem,
  updateMenuItem,
} = menuSlice.actions;

export default menuSlice.reducer;
