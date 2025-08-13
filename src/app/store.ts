// src/app/store.ts
import { configureStore } from "@reduxjs/toolkit";
import servicesReducer from "../features/services/servicesSlice.ts";

export const store = configureStore({
  reducer: {
    services: servicesReducer,
  },
});

// Infer the `RootState` type from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
