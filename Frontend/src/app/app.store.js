import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Feature/Auth/auth.slice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
