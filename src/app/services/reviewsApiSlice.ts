import { IGetReviewListArgs, IGetReviewListResponse } from "@/interfaces";
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/app/baseQuery";

export const reviewsApiSlice = createApi({
  reducerPath: "reviews",
  tagTypes: ["Reviews"],

  baseQuery: baseQuery(),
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
        };
      },
      invalidatesTags: [{ type: "Reviews", id: "LIST" }],
    }),
  }),
});

export const { useGetReviewListQuery, useCreateReviewMutation } =
  reviewsApiSlice;
