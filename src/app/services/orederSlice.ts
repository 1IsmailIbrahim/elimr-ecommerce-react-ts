import {
  CardResponse,
  CreateCardOrderParams,
  CreateOrderPayload,
  Order,
  OrdersResponse,
} from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApiSlice = createApi({
  reducerPath: "orderApi",
  tagTypes: ["OrderApi"],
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
    getAllOrders: builder.query<
      OrdersResponse,
      { limit: number; page: number }
    >({
      query: (arg) => ({
        url: `/orders?limit=${arg.limit}&page=${arg.page}`,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "OrderApi" as const,
                id: _id,
              })),
              { type: "OrderApi", id: "LIST" },
            ]
          : [{ type: "OrderApi", id: "LIST" }],
    }),

    getOrder: builder.query<Order, string>({
      query: (id) => ({
        url: `/orders/${id}`,
      }),
      providesTags: (_, __, id) => [{ type: "OrderApi", id }],
    }),

    orderPaid: builder.mutation<void, string>({
      query: (id) => ({
        url: `/orders/${id}/pay`,
        method: "PUT",
      }),
      invalidatesTags: (_, __, id) => [
        { type: "OrderApi", id },
        { type: "OrderApi", id: "LIST" },
      ],
    }),

    orderNotPaid: builder.mutation<void, string>({
      query: (id) => ({
        url: `/orders/${id}/notpaid`,
        method: "PUT",
      }),
      invalidatesTags: (_, __, id) => [
        { type: "OrderApi", id },
        { type: "OrderApi", id: "LIST" },
      ],
    }),

    orderDeliver: builder.mutation<void, string>({
      query: (id) => ({
        url: `/orders/${id}/deliver`,
        method: "PUT",
      }),
      invalidatesTags: (_, __, id) => [
        { type: "OrderApi", id },
        { type: "OrderApi", id: "LIST" },
      ],
    }),

    orderNotDelivered: builder.mutation<void, string>({
      query: (id) => ({
        url: `/orders/${id}/notdelivered`,
        method: "PUT",
      }),
      invalidatesTags: (_, __, id) => [
        { type: "OrderApi", id },
        { type: "OrderApi", id: "LIST" },
      ],
    }),

    createCashOrder: builder.mutation<
      void,
      { id: string; body: CreateOrderPayload }
    >({
      query: ({ id, body }) => ({
        url: `/orders/${id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "OrderApi", id: "LIST" }],
    }),

    createCardOrder: builder.mutation<CardResponse, CreateCardOrderParams>({
      query: ({ id }) => ({
        url: `/orders/checkout-session/${id}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: [{ type: "OrderApi", id: "LIST" }],
    }),
  }),
});

export const {
  useGetAllOrdersQuery,
  useGetOrderQuery,
  useOrderPaidMutation,
  useOrderDeliverMutation,
  useCreateCashOrderMutation,
  useOrderNotPaidMutation,
  useOrderNotDeliveredMutation,
  useCreateCardOrderMutation,
} = orderApiSlice;
