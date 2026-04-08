import { configureStore } from "@reduxjs/toolkit";
import billingReducer from "../features/billing/billingSlice";
import menuReducer from "../features/menu/menuSlice";
import reportsReducer from "../features/reports/reportsSlice";
import dashboardReducer from "../features/dashboard/dashboardSlice";
import settingsReducer from "../features/settings/settingsSlice";

export const store = configureStore({
  reducer: {
    billing: billingReducer,
    menu: menuReducer,
    reports: reportsReducer,
    dashboard: dashboardReducer,
    settings: settingsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
