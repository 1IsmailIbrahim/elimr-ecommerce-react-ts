import { IGetReviewListArgs, IGetReviewListResponse } from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const reviewsApiSlice = createApi({
  reducerPath: "reviews",
  tagTypes: ["Reviews"],

  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_SERVER_URL }),
  endpoints: (builder) => ({
    getReviewList: builder.query<IGetReviewListResponse, IGetReviewListArgs>({
      query: (arg) => ({
        url: `/reviews?limit=${arg.limit}&page=${arg.page}&product=${arg.productId}`,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "Reviews" as const,
                id: _id,
              })),
              { type: "Reviews", id: "LIST" },
            ]
          : [{ type: "Reviews", id: "LIST" }],
    }),

    createReview: builder.mutation({
      query: (body) => {
        return {
          url: `/reviews`,
          method: "POST",
          body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      invalidatesTags: [{ type: "Reviews", id: "LIST" }],
    }),
  }),
});

export const { useGetReviewListQuery, useCreateReviewMutation } =
  reviewsApiSlice;
