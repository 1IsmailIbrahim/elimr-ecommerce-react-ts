import { configureStore } from "@reduxjs/toolkit";
import { productsApiSlice } from "./services/productsApiSlice";
import { categoriesApiSlice } from "./services/categoriesApiSlice";
import { brandsApiSlice } from "./services/brandsApiSlice";
import { useDispatch, useSelector } from "react-redux";
import { reviewsApiSlice } from "./services/reviewsApiSlice";
import { cartApiSlice } from "./services/cartApiSlice";
import { authApiSlice } from "./features/authSlice";
import { userApiSlice } from "./features/userSlice";
import { addressesApiSlice } from "./services/addressesSlice";
import { wishlistApiSlice } from "./services/wishlistSlice";
import { orderApiSlice } from "./services/orederSlice";

export const store = configureStore({
  reducer: {
    [cartApiSlice.reducerPath]: cartApiSlice.reducer,
    [productsApiSlice.reducerPath]: productsApiSlice.reducer,
    [categoriesApiSlice.reducerPath]: categoriesApiSlice.reducer,
    [brandsApiSlice.reducerPath]: brandsApiSlice.reducer,
    [reviewsApiSlice.reducerPath]: reviewsApiSlice.reducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [userApiSlice.reducerPath]: userApiSlice.reducer,
    [addressesApiSlice.reducerPath]: addressesApiSlice.reducer,
    [wishlistApiSlice.reducerPath]: wishlistApiSlice.reducer,
    [orderApiSlice.reducerPath]: orderApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(cartApiSlice.middleware)
      .concat(productsApiSlice.middleware)
      .concat(categoriesApiSlice.middleware)
      .concat(brandsApiSlice.middleware)
      .concat(reviewsApiSlice.middleware)
      .concat(authApiSlice.middleware)
      .concat(userApiSlice.middleware)
      .concat(addressesApiSlice.middleware)
      .concat(wishlistApiSlice.middleware)
      .concat(orderApiSlice.middleware),
});

const apis = [
  cartApiSlice,
  productsApiSlice,
  categoriesApiSlice,
  brandsApiSlice,
  reviewsApiSlice,
  authApiSlice,
  userApiSlice,
  addressesApiSlice,
  wishlistApiSlice,
  orderApiSlice,
];

// drop cached per-user data after login / logout
export const resetApis = () => apis.forEach((api) => store.dispatch(api.util.resetApiState()));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
