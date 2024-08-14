import { IBrand, IGetBrandsResponse } from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const brandsApiSlice = createApi({
  reducerPath: "brands",
  tagTypes: ["Brands"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    baseUrl: "https://ecommerce-backend-chi-rose.vercel.app/api/v1",
  }),
  endpoints: (builder) => ({
    getBrandList: builder.query<
      IGetBrandsResponse,
      { limit: number; page: number }
    >({
      query: ({ limit, page }) => `/brands?limit=${limit}&page=${page}`,
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "Brands" as const,
                id: _id,
              })),
              { type: "Brands", id: "LIST" },
            ]
          : [{ type: "Brands", id: "LIST" }],
    }),

    getBrand: builder.query<IBrand, { id: string }>({
      query: (arg) => ({
        url: `/brands/${arg.id}`,
      }),
    }),

    createBrand: builder.mutation<void, Omit<IBrand, "_id">>({
      query: (body) => ({
        url: `/brands`,
        method: "POST",
        body,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: [{ type: "Brands", id: "LIST" }],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetBrandListQuery,
  useCreateBrandMutation,
  useGetBrandQuery,
} = brandsApiSlice;
