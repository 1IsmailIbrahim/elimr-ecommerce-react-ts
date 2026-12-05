import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/app/baseQuery";
import { IPaginationResult, IProduct } from "@/interfaces";

export interface IProductQuery {
  limit: number;
  page: number;
  category?: string[];
  brand?: string[];
  priceFrom?: number;
  priceTo?: number;
  sort?: string;
  keyword?: string;
}

const toQuery = ({ limit, page, category = [], brand = [], priceFrom, priceTo, sort, keyword }: IProductQuery) => {
  const q = new URLSearchParams({ limit: String(limit), page: String(page) });
  category.forEach((c) => q.append("category[in][]", c));
  brand.forEach((b) => q.append("brand[in][]", b));
  if (priceFrom) q.set("price[gte]", String(priceFrom));
  if (priceTo) q.set("price[lte]", String(priceTo));
  if (sort) q.set("sort", sort);
  if (keyword) q.set("keyword", keyword);
  return q.toString();
};

export const productsApiSlice = createApi({
  reducerPath: "products",
  tagTypes: ["Products"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: baseQuery(),
  endpoints: (builder) => ({
    getProductList: builder.query<
      {
        data: IProduct[];
        paginationResult: IPaginationResult;
        results: number;
      },
      IProductQuery
    >({
      query: (arg) => `/products?${toQuery(arg)}`,
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "Products" as const,
                id: _id,
              })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    getProduct: builder.query<{ data: IProduct }, { id: string }>({
      query: (arg) => {
        return {
          url: `/products/${arg.id}`,
        };
      },
      providesTags: (_r, _e, arg) => [{ type: "Products", id: arg.id }],
    }),

    createProduct: builder.mutation<IProduct, FormData>({
      query: (body) => {
        return {
          url: `/products`,
          method: "POST",
          body,
        };
      },
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    updateProduct: builder.mutation<void, { id: string; body: FormData }>({
      query: ({ id, body }) => {
        return {
          url: `/products/${id}`,
          method: "PUT",
          body,
        };
      },
      invalidatesTags: (_r, _e, arg) => [{ type: "Products", id: "LIST" }, { type: "Products", id: arg.id }],
    }),

    deleteProduct: builder.mutation<{ success: boolean }, string>({
      query: (id) => {
        return {
          url: `/products/${id}`,
          method: "DELETE",
        };
      },
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
  }),
});

export const {
  useGetProductListQuery,
  useCreateProductMutation,
  useGetProductQuery,
  useDeleteProductMutation,
  useUpdateProductMutation,
} = productsApiSlice;
