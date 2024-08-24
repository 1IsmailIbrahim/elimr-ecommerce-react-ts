import {
  IAddProductToCartRequest,
  ICartCouponResponse,
  ICartResponse,
  IUpdateQuantityRequest,
} from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cartApiSlice = createApi({
  reducerPath: "cartApi",
  tagTypes: ["CartApi"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_SERVER_URL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getCart: builder.query<ICartResponse, void>({
      query: () => ({
        url: "/cart",
      }),
      providesTags: (result) =>
        result?.data?.products && Array.isArray(result.data.products)
          ? [
              ...result.data.products.map(({ _id }) => ({
                type: "CartApi" as const,
                id: _id,
              })),
              { type: "CartApi", id: "LIST" },
            ]
          : [{ type: "CartApi", id: "LIST" }],
    }),

    clearCart: builder.mutation<void, void>({
      query: () => ({
        url: "/cart",
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "CartApi", id: "LIST" }],
    }),

    applyCoupon: builder.mutation<ICartCouponResponse, { couponName: string }>({
      query: (body) => ({
        url: "/cart/applyCoupon",
        method: "PUT",
        body,
      }),
      invalidatesTags: [{ type: "CartApi", id: "LIST" }],
    }),

    addProductToCart: builder.mutation<ICartResponse, IAddProductToCartRequest>(
      {
        query: (body) => ({
          url: "/cart",
          method: "POST",
          body,
        }),
        invalidatesTags: [{ type: "CartApi", id: "LIST" }],
      }
    ),

    updateQuantity: builder.mutation<void, IUpdateQuantityRequest>({
      query: ({ id, body }) => ({
        url: `/cart/${id}`,
        method: "PUT",
        body,
      }),
      async onQueryStarted({ id, body }, { dispatch, queryFulfilled }) {
        // Create a patch to optimistically update the cache
        const patchResult = dispatch(
          cartApiSlice.util.updateQueryData("getCart", undefined, (draft) => {
            const item = draft.data.products.find(
              (product) => product._id === id
            );
            if (item) {
              item.count = body.count; // Update the quantity in the draft
            }
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: [{ type: "CartApi", id: "LIST" }],
    }),

    removeProductFromCart: builder.mutation<void, string>({
      query: (id) => ({
        url: `/cart/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "CartApi", id: "LIST" }],
    }),
  }),
});

export const {
  useGetCartQuery,
  useClearCartMutation,
  useApplyCouponMutation,
  useAddProductToCartMutation,
  useRemoveProductFromCartMutation,
  useUpdateQuantityMutation,
} = cartApiSlice;
