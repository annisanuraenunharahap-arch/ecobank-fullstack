import { configureStore } from "@reduxjs/toolkit";
import auth from "./authSlice";
import deposit from "./depositSlice";

export const store = configureStore({ reducer: { auth, deposit } });