import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { menuItemReducer } from "./menuItemSlice";
import { shoppingCartReducer } from "./shoppingCartSlice";
import { userAuthReducer } from "./userAuthSlice";
import {
  authApi,
  menuItemApi,
  orderApi,
  paymentApi,
  shoppingCartApi,
} from "./apis";

const appReducer = combineReducers({
  menuItemStore: menuItemReducer,
  shoppingCartStore: shoppingCartReducer,
  userAuthStore: userAuthReducer,

  [menuItemApi.reducerPath]: menuItemApi.reducer,
  [shoppingCartApi.reducerPath]: shoppingCartApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [paymentApi.reducerPath]: paymentApi.reducer,
  [orderApi.reducerPath]: orderApi.reducer,
});

// rootReducer จะรีเซ็ต state เมื่อได้รับ action LOGOUT
export const rootReducer = (state: any, action: any) => {
  if (action.type === "LOGOUT") {
    state = undefined; // เคลียร์ทั้ง store
  }
  return appReducer(state, action);
};
