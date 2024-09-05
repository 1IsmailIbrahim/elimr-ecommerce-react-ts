import { IBrand, IGetBrandsResponse } from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const brandsApiSlice = createApi({
  reducerPath: "brands",
  tagTypes: ["Brands"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_SERVER_URL,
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

    createBrand: builder.mutation<void, FormData>({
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

    updateBrand: builder.mutation<void, { id: string; body: FormData }>({
      query: ({ id, body }) => ({
        url: `/brands/${id}`,
        method: "PUT",
        body,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Brands", id }],
    }),

    deleteBrand: builder.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `/brands/${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Brands", id }],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetBrandListQuery,
  useCreateBrandMutation,
  useGetBrandQuery,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
} = brandsApiSlice;
