import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./features/cartSlice";
import { productsApiSlice } from "./services/productsApiSlice";
import { categoriesApiSlice } from "./services/categoriesApiSlice";
import { brandsApiSlice } from "./services/brandsApiSlice";
export const store = configureStore({
  reducer: {
    cart: cartSlice,
    [productsApiSlice.reducerPath]: productsApiSlice.reducer,
    [categoriesApiSlice.reducerPath]: categoriesApiSlice.reducer,
    [brandsApiSlice.reducerPath]: brandsApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(productsApiSlice.middleware)
      .concat(categoriesApiSlice.middleware)
      .concat(brandsApiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
