import { IGetReviewListArgs, IGetReviewListResponse } from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const reviewsApiSlice = createApi({
  reducerPath: "reviews",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_SERVER_URL }),
  endpoints: (builder) => ({
    getReviewList: builder.query<IGetReviewListResponse, IGetReviewListArgs>({
      query: (arg) => ({
        url: `/reviews?limit=${arg.limit}&page=${arg.page}&product=${arg.productId}`,
      }),
    }),
  }),
});

export const { useGetReviewListQuery } = reviewsApiSlice;
