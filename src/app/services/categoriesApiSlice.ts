import { IGetCategoryListResponse, IGetCategoryResponse } from "@/interfaces";
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/app/baseQuery";

export const categoriesApiSlice = createApi({
  reducerPath: "categories",
  tagTypes: ["Categories"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: baseQuery(),
  endpoints: (builder) => ({
    getCategoryList: builder.query<
      IGetCategoryListResponse,
      { limit: number; page: number }
    >({
      query: ({ limit, page }) => ({
        url: `/categories?limit=${limit}&page=${page}`,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "Categories" as const,
                id: _id,
              })),
              { type: "Categories", id: "LIST" },
            ]
          : [{ type: "Categories", id: "LIST" }],
    }),

    // GET Category
    getCategory: builder.query<IGetCategoryResponse, { id: string }>({
      query: ({ id }) => ({
        url: `/categories/${id}`,
      }),
    }),

    createCategory: builder.mutation<void, FormData>({
      query: (formData) => ({
        url: `/categories`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [{ type: "Categories", id: "LIST" }],
    }),

    updateCategory: builder.mutation<void, { id: string; body: FormData }>({
      query: ({ id, body }) => ({
        url: `/categories/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: [{ type: "Categories", id: "LIST" }],
    }),

    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Categories", id: "LIST" }],
    }),
  }),
});

export const {
  useGetCategoryListQuery,
  useCreateCategoryMutation,
  useGetCategoryQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApiSlice;
